/* ==========================================================================
   COSMOS.CSS — CSS parser + specificity
   Bộ phân tích nhỏ, đủ dùng cho lab, mission và máy đo specificity.
   ========================================================================== */

(function () {
  "use strict";

  function stripComments(css) {
    return String(css || "").replace(/\/\*[\s\S]*?\*\//g, "");
  }

  /* Tách theo dấu phân cách ở cấp ngoài cùng (bỏ qua ngoặc, chuỗi). */
  function splitTopLevel(str, sep) {
    var parts = [];
    var buf = "";
    var depth = 0;
    var quote = null;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        buf += ch;
        if (ch === quote && str[i - 1] !== "\\") quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
      if (ch === "(" || ch === "[") depth++;
      if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
      if (ch === sep && depth === 0) {
        parts.push(buf);
        buf = "";
        continue;
      }
      buf += ch;
    }
    parts.push(buf);
    return parts.map(function (p) { return p.trim(); }).filter(Boolean);
  }

  /* Tìm dấu đóng ngoặc tương ứng, tính từ vị trí mở. */
  function matchParen(str, openIdx) {
    var depth = 0;
    var quote = null;
    for (var i = openIdx; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        if (ch === quote && str[i - 1] !== "\\") quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; continue; }
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  /* ---------------------------- declarations ---------------------------- */
  function parseDecls(body) {
    var decls = [];
    splitTopLevel(body, ";").forEach(function (chunk) {
      var idx = chunk.indexOf(":");
      if (idx === -1) return;
      var prop = chunk.slice(0, idx).trim().toLowerCase();
      var value = chunk.slice(idx + 1).trim();
      if (!prop || !value) return;
      decls.push({ prop: prop, value: value });
    });
    return decls;
  }

  /* ------------------------------- rules -------------------------------- */
  function parse(css) {
    var rules = [];
    var text = stripComments(css);
    var i = 0;
    var buf = "";
    while (i < text.length) {
      var ch = text[i];
      if (ch === "{") {
        var close = matchParen(text, i);
        // matchParen dùng cho ngoặc tròn; với ngoặc nhọn ta tự quét cân bằng
        var depth = 1;
        var j = i + 1;
        while (j < text.length && depth > 0) {
          if (text[j] === "{") depth++;
          else if (text[j] === "}") depth--;
          j++;
        }
        var body = text.slice(i + 1, j - 1);
        var selector = buf.trim().replace(/\s+/g, " ");
        buf = "";
        i = j;
        if (!selector) continue;
        if (/^@(media|supports|layer|container)\b/i.test(selector)) {
          parse(body).forEach(function (r) { rules.push(r); });
        } else if (selector[0] !== "@") {
          rules.push({ selector: selector, decls: parseDecls(body) });
        }
      } else if (ch === "}") {
        buf = "";
        i++;
      } else {
        buf += ch;
        i++;
      }
    }
    return rules;
  }

  /* ---------------------------- specificity ----------------------------- */
  function compareSpec(x, y) {
    if (x.a !== y.a) return x.a - y.a;
    if (x.b !== y.b) return x.b - y.b;
    return x.c - y.c;
  }

  function maxSpec(text) {
    var parts = splitTopLevel(text, ",");
    var best = { a: 0, b: 0, c: 0 };
    parts.forEach(function (p) {
      var s = specificity(p);
      if (compareSpec(s, best) > 0) best = s;
    });
    return best;
  }

  function specificity(selector) {
    if (!selector || !String(selector).trim()) return { a: 0, b: 0, c: 0 };
    var s = String(selector).trim();
    var a = 0, b = 0, c = 0;

    /* attribute selectors → class-level */
    s = s.replace(/\[[^\]]*\]/g, function () { b++; return " "; });

    /* pseudo-elements */
    s = s.replace(/::[a-zA-Z-]+/g, function () { c++; return " "; });

    /* pseudo-classes, xử lý riêng các hàm đặc biệt */
    var out = "";
    var i = 0;
    while (i < s.length) {
      var ch = s[i];
      if (ch === ":") {
        var m = /^:([a-zA-Z-]+)/.exec(s.slice(i));
        if (m) {
          var name = m[1].toLowerCase();
          var j = i + m[0].length;
          if (s[j] === "(") {
            var close = matchParen(s, j);
            if (close === -1) { b++; i = j; continue; }
            var inner = s.slice(j + 1, close);
            if (name === "where") {
              /* :where() → 0 */
            } else if (name === "is" || name === "not" || name === "has" || name === "matches" || name === "any") {
              var mx = maxSpec(inner);
              a += mx.a; b += mx.b; c += mx.c;
            } else {
              b++; /* :nth-child(), :lang(), :dir()… */
            }
            i = close + 1;
            continue;
          }
          b++;
          i = j;
          continue;
        }
      }
      out += ch;
      i++;
    }
    s = out;

    var ids = s.match(/#[\w-]+/g);
    if (ids) a += ids.length;
    s = s.replace(/#[\w-]+/g, " ");

    var classes = s.match(/\.[\w-]+/g);
    if (classes) b += classes.length;
    s = s.replace(/\.[\w-]+/g, " ");

    var typeMatches = s.match(/(^|[\s>+~,(])([a-zA-Z][\w-]*)/g);
    if (typeMatches) c += typeMatches.length;

    return { a: a, b: b, c: c };
  }

  function specString(spec) {
    return spec.a + "," + spec.b + "," + spec.c;
  }

  function specLabel(spec) {
    return "(" + spec.a + "," + spec.b + "," + spec.c + ")";
  }

  function isValidSelector(selector) {
    if (!selector || !String(selector).trim()) return false;
    try {
      document.createDocumentFragment().querySelector(selector);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ------------------------- evaluate a CSS lab ------------------------- */
  function evaluate(css, def, doc) {
    var rules = parse(css);
    var results = [];
    var forbidden = def && def.forbid ? def.forbid.test(css || "") : false;

    (def.requirements || []).forEach(function (req) {
      var item = { label: req.label, pass: false };

      if (forbidden) {
        item.pass = false;
        results.push(item);
        return;
      }

      if (req.computed) {
        try {
          var el = doc.querySelector(req.computed.selector);
          if (el && doc.defaultView) {
            var actual = doc.defaultView.getComputedStyle(el).getPropertyValue(req.computed.prop);
            item.pass = norm(actual) === norm(req.computed.value);
            item.actual = actual;
          }
        } catch (e) {
          item.pass = false;
        }
        results.push(item);
        return;
      }

      var candidates = rules.filter(function (rule) {
        if (req.selector && !req.selector.test(rule.selector)) return false;
        if (req.props) {
          var hasProp = req.props.some(function (p) {
            return rule.decls.some(function (d) { return d.prop === p; });
          });
          if (!hasProp) return false;
          if (req.value) {
            var hasValue = req.props.some(function (p) {
              return rule.decls.some(function (d) { return d.prop === p && req.value.test(d.value); });
            });
            if (!hasValue) return false;
          }
        }
        if (req.needMatch) {
          try {
            if (!doc.querySelectorAll(rule.selector.replace(/::[a-zA-Z-]+/g, "")).length) return false;
          } catch (e) {
            return false;
          }
        }
        if (typeof req.minClasses === "number" || typeof req.maxIds === "number") {
          var parts = splitTopLevel(rule.selector, ",");
          var ok = parts.some(function (part) {
            var spec = specificity(part);
            if (typeof req.minClasses === "number" && spec.b < req.minClasses) return false;
            if (typeof req.maxIds === "number" && spec.a > req.maxIds) return false;
            return true;
          });
          if (!ok) return false;
        }
        return true;
      });

      item.pass = candidates.length > 0;
      results.push(item);
    });

    var allPass = results.length > 0 && results.every(function (r) { return r.pass; }) && !forbidden;
    return { results: results, allPass: allPass, forbidden: forbidden, rules: rules };
  }

  function norm(v) {
    return String(v || "").toLowerCase().replace(/\s+/g, "").trim();
  }

  window.CS = window.CS || {};
  window.CS.css = {
    stripComments: stripComments,
    splitTopLevel: splitTopLevel,
    parse: parse,
    parseDecls: parseDecls,
    specificity: specificity,
    maxSpec: maxSpec,
    specLabel: specLabel,
    specString: specString,
    isValid: isValidSelector,
    evaluate: evaluate
  };
})();
