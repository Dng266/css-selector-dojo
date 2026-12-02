/* ==========================================================================
   COSMOS.CSS — curriculum data
   Toàn bộ nội dung 8 trạm, lab, quiz, mission và bảng tra cứu.
   ========================================================================== */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };

  var codeCard = function (lang, file, code, caption) {
    return (
      '<div class="code-card">' +
      '<div class="code-head"><div class="dots"><i></i><i></i><i></i></div>' +
      '<span class="file">' + file + "</span>" +
      '<span class="lang">' + lang + "</span>" +
      "</div>" +
      '<div class="code-body"><pre class="code" data-lang="' + lang + '">' + esc(code) + "</pre></div>" +
      "</div>" +
      (caption ? '<p class="code-caption">' + caption + "</p>" : "")
    );
  };

  var ICONS = {
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 10.5V17M12 7.2v.4" stroke-linecap="round"/></svg>',
    tip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v2M5.6 5.6l1.4 1.4M3 12h2M18.4 5.6L17 7M21 12h-2M8 21h8M9 18h6M9.5 15.2a5.5 5.5 0 1 1 5 0V17h-5v-1.8Z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 4 2.8 20h18.4L12 4Z" stroke-linejoin="round"/><path d="M12 10v4M12 17.2v.3" stroke-linecap="round"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h14v16H5z" stroke-linejoin="round"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" stroke-linecap="round"/></svg>'
  };

  var co = function (tone, label, html) {
    return (
      '<div class="callout ' + tone + '"><div class="co-icon">' + ICONS[tone] + "</div>" +
      '<div class="co-body"><b class="co-label">' + label + "</b>" + html + "</div></div>"
    );
  };

  var anatomy = {
    rule:
      '<div class="anatomy">' +
      '<div class="anatomy-top"><span>orbit.css</span><span>cấu trúc một rule</span></div>' +
      '<div class="anatomy-code"><pre><span class="sel">h1</span> <span class="punc">{</span>\n' +
      '  <span class="prop">color</span>: <span class="val">#7dd3fc</span>; <span class="mark p2">2</span>\n' +
      '  <span class="prop">font-size</span>: <span class="val">2rem</span>;\n' +
      '<span class="punc">}</span><span class="mark">1</span></pre></div>' +
      '<div class="anatomy-legend">' +
      '<div><b><i>1</i>Selector</b><span>“Địa chỉ” gọi tên phần tử cần trang trí.</span></div>' +
      '<div><b><i>2</i>Declaration</b><span>Cặp <code>thuộc-tính: giá-trị;</code> bên trong cặp ngoặc nhọn.</span></div>' +
      '<div><b><i>3</i>Dấu ;</b><span>Kết thúc mỗi declaration. Thiếu dấu này, rule có thể bị bỏ qua.</span></div>' +
      "</div></div>"
  };

  /* --------------------------------------------------------------------- */
  var CHAPTERS = [
    /* ============================ CHAPTER 1 ============================ */
    {
      id: 1,
      slug: "selector-la-gi",
      title: "Bệ phóng Zero-G",
      subtitle: "Selector là gì?",
      orbit: "Quỹ đạo 01",
      accent: "#6ee7ff",
      accent2: "#38bdf8",
      duration: "10 phút",
      skills: ["Cấu trúc CSS rule", "Selector theo tên thẻ"],
      intro:
        "Bạn vừa đặt chân tới Trạm Phóng Alpha. Mọi hệ thống ngoài kia — đèn hiệu, cửa khoang, màn hình điều hướng — đều phản hồi một ngôn ngữ duy nhất: CSS. Và muốn ra lệnh cho một linh kiện, trước hết bạn phải gọi đúng tên nó. Đó chính là việc của <strong>selector</strong>.",
      sections: [
        "<h2><span class='h-num'>01</span>Một rule CSS gồm những gì?</h2>",
        "<p class='lead-p'>CSS được viết thành từng <strong>rule</strong> (quy tắc). Mỗi rule trả lời hai câu hỏi: <em>chọn phần tử nào?</em> và <em>trang trí ra sao?</em></p>",
        anatomy.rule,
        "<p>Phần đứng trước cặp ngoặc nhọn là <strong>selector</strong>. Phần nằm trong ngoặc là <strong>declaration block</strong> — nơi bạn khai báo các thuộc tính. Toàn bộ rule trên nói rằng: <em>“Hãy tìm mọi thẻ <code>h1</code>, cho chữ màu xanh băng và cỡ chữ 2rem.”</em></p>",
        "<h2><span class='h-num'>02</span>Selector theo tên thẻ</h2>",
        "<p>Selector đơn giản nhất là tên một thẻ HTML. Nó chọn <strong>tất cả</strong> phần tử cùng loại trên trang — giống như một lệnh phát thanh gọi toàn bộ một phi hành đoàn.</p>",
        codeCard(
          "html",
          "station.html",
          "<h1>Trạm Phóng Alpha</h1>\n<p>Hệ thống oxy đạt 100%.</p>\n<p>Cửa khoang 03 đã mở.</p>"
        ),
        codeCard(
          "css",
          "orbit.css",
          "h1 {\n  color: #7dd3fc;\n}\n\np {\n  color: #c9d3ef;\n  line-height: 1.6;\n}"
        ),
        "<p>Hai rule trên chọn hai “nhóm” phần tử khác nhau. <code>h1</code> chỉ đụng tới tiêu đề lớn; <code>p</code> chạm vào cả hai đoạn văn. Không có dấu chấm, không có dấu thăng — chỉ là tên thẻ.</p>",
        "<div class='table-wrap'><table><thead><tr><th>Selector</th><th>Chọn</th><th>Dùng khi</th></tr></thead><tbody>" +
          "<tr><td><code>h1</code></td><td>Mọi tiêu đề cấp 1</td><td>Tiêu đề chính của trang</td></tr>" +
          "<tr><td><code>p</code></td><td>Mọi đoạn văn</td><td>Nội dung đọc</td></tr>" +
          "<tr><td><code>a</code></td><td>Mọi liên kết</td><td>Điều hướng, tài liệu</td></tr>" +
          "<tr><td><code>button</code></td><td>Mọi nút bấm</td><td>Hành động của người dùng</td></tr>" +
          "<tr><td><code>li</code></td><td>Mọi mục trong danh sách</td><td>Menu, danh sách dữ liệu</td></tr>" +
          "<tr><td><code>img</code></td><td>Mọi hình ảnh</td><td>Ảnh, biểu đồ, bản đồ</td></tr>" +
          "</tbody></table></div>",
        co(
          "tip",
          "Mẹo phi hành gia",
          "Viết tên thẻ bằng chữ thường: <code>p</code>, <code>h1</code>, <code>button</code>. Và nhớ dấu <code>;</code> sau mỗi declaration — thiếu nó là lệnh bị treo giữa không trung."
        ),
        co(
          "warn",
          "Selector sai không báo lỗi",
          "Nếu bạn viết <code>paragrap</code> thay vì <code>p</code>, CSS không nổi đèn đỏ. Nó chỉ im lặng không chọn gì cả. Vì vậy, hãy kiểm tra bằng mắt và bằng lab — chứ đừng chờ thông báo lỗi."
        ),
        "<h3>Thử ngay trong DevTools</h3>",
        "<p>Mở trang bất kỳ, nhấn <code>F12</code> (hoặc chuột phải → Inspect). Tab <strong>Elements</strong> bên trái, panel <strong>Styles</strong> bên phải. Bạn có thể sửa selector tại chỗ và thấy giao diện thay đổi ngay lập tức. Đây là buồng lái thật của mọi lập trình viên giao diện.</p>"
      ].join(""),
      labs: [
        {
          id: "1a",
          title: "Gọi tên các đoạn nhật ký",
          prompt: "Chọn <strong>cả hai đoạn văn</strong> trong nhật ký trạm. Viết selector vào ô bên dưới rồi kiểm tra.",
          html:
            '<article class="mission-log">\n' +
            "  <h2>Nhật ký Trạm Alpha</h2>\n" +
            "  <p>Ngày 01 — Hệ thống oxy đạt 100%.</p>\n" +
            "  <p>Ngày 02 — Bắt được tín hiệu lạ từ vành đai Kuiper.</p>\n" +
            '  <span class="badge-live">TRỰC TUYẾN</span>\n' +
            "</article>",
          solution: "p",
          hint: "Đoạn văn dùng thẻ <code>p</code>. Bạn chỉ cần gõ đúng tên thẻ, không dấu chấm, không ngoặc.",
          explanation: "Selector <code>p</code> chọn mọi thẻ đoạn văn trong trang — chính xác là hai đoạn trong nhật ký."
        },
        {
          id: "1b",
          title: "Chọn tiêu đề cấp 2",
          prompt: "Trạm có nhiều cấp tiêu đề. Chỉ chọn <strong>các thẻ h2</strong>, không đụng tới h1 hay h3.",
          html:
            "<h1>Trạm Phóng Alpha</h1>\n" +
            "<h2>Trạng thái hệ thống</h2>\n" +
            "<p>Mọi cảm biến hoạt động bình thường.</p>\n" +
            "<h2>Phi hành đoàn</h2>\n" +
            "<h3>Ca trực đêm</h3>",
          solution: "h2",
          hint: "Tên thẻ tiêu đề cấp 2 là <code>h2</code>.",
          explanation: "<code>h2</code> chỉ chọn tiêu đề cấp 2. Tiêu đề cấp 1 và cấp 3 là những thẻ khác, nên không bị ảnh hưởng."
        },
        {
          id: "1c",
          title: "Mở kênh liên lạc",
          prompt: "Chọn <strong>tất cả các liên kết</strong> trong bảng điều khiển. Có hai liên kết và một nút bấm — đừng chọn nút.",
          html:
            '<div class="comms">\n' +
            '  <a href="#telemetry">Dữ liệu viễn trắc</a>\n' +
            '  <a href="#crew">Danh sách phi hành đoàn</a>\n' +
            "  <button>Gửi tín hiệu</button>\n" +
            "  <span>Kênh 7 · bảo mật</span>\n" +
            "</div>",
          solution: "a",
          hint: "Liên kết được viết bằng thẻ <code>a</code> (anchor). Nút bấm là thẻ <code>button</code> — khác hoàn toàn.",
          explanation: "Đúng! Thẻ <code>a</code> đại diện cho liên kết. Nút bấm và văn bản thường không bị ảnh hưởng."
        }
      ],
      quiz: [
        {
          q: "Trong rule <code>h1 { color: #7dd3fc; }</code>, phần nào là selector?",
          options: ["<code>h1</code>", "<code>color</code>", "<code>#7dd3fc</code>", "Cả dòng"],
          answer: 0,
          explain: "<code>h1</code> đứng trước cặp ngoặc nhọn nên là selector. <code>color</code> là thuộc tính, <code>#7dd3fc</code> là giá trị."
        },
        {
          q: "Selector làm công việc gì?",
          options: [
            "Chỉ ra phần tử nào sẽ nhận style",
            "Tạo phần tử HTML mới",
            "Đổi nội dung văn bản của trang",
            "Tải font chữ từ Internet"
          ],
          answer: 0,
          explain: "Selector là “địa chỉ” của phần tử. Nó quyết định rule CSS áp dụng lên ai; việc trang trí nằm trong declaration block."
        },
        {
          q: "Cú pháp nào đúng cho một rule CSS?",
          options: [
            "<code>p { color: blue; }</code>",
            "<code>p ( color: blue )</code>",
            "<code>{ p: color blue }</code>",
            "<code>p = color: blue</code>"
          ],
          answer: 0,
          explain: "Rule CSS dùng ngoặc nhọn, mỗi declaration có dạng <code>thuộc-tính: giá-trị;</code>. Ba đáp án còn lại đều không phải cú pháp CSS."
        },
        {
          q: "Muốn chọn tất cả thẻ <code>&lt;li&gt;</code> trong danh sách, bạn viết gì?",
          options: ["<code>.li</code>", "<code>#li</code>", "<code>li</code>", "<code>&lt;li&gt;</code>"],
          answer: 2,
          explain: "Selector theo tên thẻ chỉ là tên thẻ: <code>li</code>. Dấu chấm là class, dấu thăng là id, còn viết <code>&lt;li&gt;</code> là cú pháp HTML chứ không phải CSS."
        }
      ],
      log: "Mảnh 01: Ngoài vũ trụ, mọi thứ đều được gọi tên. Gọi đúng tên, hệ thống sẽ trả lời."
    },

    /* ============================ CHAPTER 2 ============================ */
    {
      id: 2,
      slug: "class-va-id",
      title: "Vành đai Class & ID",
      subtitle: "Gọi tên nhóm và định danh duy nhất",
      orbit: "Quỹ đạo 02",
      accent: "#a78bfa",
      accent2: "#8b5cf6",
      duration: "12 phút",
      skills: ["Class selector", "ID selector", "Kết hợp class"],
      intro:
        "Ở Trạm 01, bạn gọi tên mọi thẻ cùng loại. Nhưng ngoài kia có ba hành tinh đá — không phải hành tinh nào cũng cần chung một màu. Bạn cần <strong>nhãn dán</strong> để chọn một nhóm cụ thể, và <strong>mã định danh</strong> để gọi đúng một thiết bị duy nhất.",
      sections: [
        "<h2><span class='h-num'>01</span>Class — nhãn dán dùng chung</h2>",
        "<p>Trong HTML, mỗi phần tử có thể mang thuộc tính <code>class</code>. Nhiều phần tử được phép dùng <em>cùng một class</em>. Trong CSS, bạn chọn class bằng dấu chấm <code>.</code> đặt trước tên:</p>",
        codeCard(
          "html",
          "crew.html",
          '<p class="crew">Linh — Phi công</p>\n<p class="crew">Minh — Kỹ sư</p>\n<button class="crew">Gọi liên lạc</button>'
        ),
        codeCard("css", "crew.css", ".crew {\n  color: #5eead4;\n  letter-spacing: 0.02em;\n}"),
        "<p>Dấu chấm là phần bắt buộc: <code>.crew</code> chọn mọi phần tử có class <code>crew</code>. Nếu quên dấu chấm, <code>crew</code> sẽ mang nghĩa “mọi thẻ &lt;crew&gt;” — một thẻ không hề tồn tại.</p>",
        "<h2><span class='h-num'>02</span>Một phần tử, nhiều class</h2>",
        "<p>Phần tử có thể mang nhiều class, cách nhau bởi khoảng trắng. Đây là nền tảng để tái sử dụng style và tạo biến thể:</p>",
        codeCard(
          "html",
          "planets.html",
          '<div class="planet ocean">Hải Vương</div>\n<div class="planet rocky">Hỏa Tinh</div>\n<div class="ocean">Vùng biển khí</div>'
        ),
        codeCard(
          "css",
          "planets.css",
          ".planet {\n  border-radius: 50%;\n}\n\n.ocean {\n  background: #0ea5e9;\n}\n\n/* chỉ phần tử có CẢ HAI class */\n.planet.ocean {\n  box-shadow: 0 0 24px #38bdf8;\n}"
        ),
        co(
          "note",
          "Hai class dính liền nhau",
          "<code>.planet.ocean</code> nghĩa là “có class <code>planet</code> <strong>và</strong> có class <code>ocean</code>”. Không có khoảng trắng giữa hai dấu chấm. Nếu viết <code>.planet .ocean</code> (có khoảng trắng), ý nghĩa đổi hoàn toàn — chúng ta sẽ học ở Trạm 03."
        ),
        "<h2><span class='h-num'>03</span>ID — mã định danh duy nhất</h2>",
        "<p>Mỗi <code>id</code> chỉ nên xuất hiện <strong>một lần</strong> trong một trang. Chọn id bằng dấu thăng <code>#</code>:</p>",
        codeCard(
          "html",
          "earth.html",
          '<section class="planet" id="earth">\n  <h2>Trái Đất</h2>\n</section>'
        ),
        codeCard("css", "earth.css", "#earth {\n  border: 1px solid #6ee7ff;\n}"),
        "<div class='table-wrap'><table><thead><tr><th></th><th>Class <code>.tên</code></th><th>ID <code>#tên</code></th></tr></thead><tbody>" +
          "<tr><td><b>Dùng cho</b></td><td>Nhóm phần tử có chung đặc điểm</td><td>Một phần tử duy nhất</td></tr>" +
          "<tr><td><b>Số lần / trang</b></td><td>Không giới hạn</td><td>Chỉ nên một lần</td></tr>" +
          "<tr><td><b>Tái sử dụng</b></td><td>Rất tốt</td><td>Kém linh hoạt</td></tr>" +
          "<tr><td><b>Độ ưu tiên</b></td><td>Thấp hơn ID</td><td>Cao hơn class</td></tr>" +
          "<tr><td><b>Dùng chủ yếu để</b></td><td>Style giao diện</td><td>Neo trang, JavaScript, phần tử đặc biệt</td></tr>" +
          "</tbody></table></div>",
        co(
          "warn",
          "Đừng dùng ID để style hàng loạt",
          "ID rất mạnh về độ ưu tiên (bạn sẽ thấy ở Trạm 07), nên lạm dụng ID sẽ khiến CSS khó ghi đè về sau. Hãy mặc định dùng class; chỉ dùng ID khi thật sự có một phần tử duy nhất."
        ),
        "<h3>Ghép tên thẻ với class</h3>",
        "<p>Có thể yêu cầu cả loại thẻ lẫn class: <code>article.card</code> chỉ chọn những <code>&lt;article&gt;</code> có class <code>card</code> — không chọn <code>&lt;div class=\"card\"&gt;</code>. Cách này giúp thu hẹp phạm vi khi cần chính xác.</p>"
      ].join(""),
      labs: [
        {
          id: "2a",
          title: "Đánh dấu các hành tinh",
          prompt: "Chọn <strong>cả ba hành tinh</strong> có class <code>planet</code>. Trạm và mặt trăng không được chọn.",
          html:
            '<div class="fleet">\n' +
            '  <span class="planet mars">Sao Hỏa</span>\n' +
            '  <span class="planet">Sao Mộc</span>\n' +
            '  <span class="station">Trạm Luna</span>\n' +
            '  <span class="planet ice">Hải Vương</span>\n' +
            '  <span class="moon">Titan</span>\n' +
            "</div>",
          solution: ".planet",
          hint: "Class bắt đầu bằng dấu chấm: <code>.planet</code>.",
          explanation: "Selector <code>.planet</code> chọn mọi phần tử mang class đó, bất kể chúng còn class nào khác."
        },
        {
          id: "2b",
          title: "Gọi đúng Trái Đất",
          prompt: "Trong đội hình có nhiều hành tinh. Chỉ chọn phần tử có <strong>id <code>earth</code></strong>.",
          html:
            '<div class="solar">\n' +
            '  <span class="planet">Sao Kim</span>\n' +
            '  <span class="planet" id="earth">Trái Đất</span>\n' +
            '  <span class="planet">Sao Hỏa</span>\n' +
            "</div>",
          solution: "#earth",
          hint: "ID bắt đầu bằng dấu thăng: <code>#earth</code>.",
          explanation: "Dấu <code>#</code> gọi duy nhất phần tử mang id đó. Đây là cách chính xác nhất để nhắm một phần tử đơn lẻ."
        },
        {
          id: "2c",
          title: "Khoang đang trực",
          prompt: "Chỉ chọn thẻ vừa có class <code>card</code> vừa có class <code>active</code>.",
          html:
            '<article class="card">Khoang nghỉ</article>\n' +
            '<article class="card active">Khoang chỉ huy</article>\n' +
            '<article class="card featured">Khoang quan sát</article>\n' +
            '<article class="charter">Bản đồ sao</article>',
          solution: ".card.active",
          hint: "Viết hai class dính liền, mỗi class có dấu chấm riêng: <code>.card.active</code>.",
          explanation: "Hai class dính liền nghĩa là phần tử phải có đồng thời cả hai. Khoang chỉ huy là phần tử duy nhất thỏa điều kiện."
        }
      ],
      quiz: [
        {
          q: "Selector <code>.moon</code> chọn những gì?",
          options: [
            "Mọi phần tử có class moon",
            "Mọi thẻ &lt;moon&gt;",
            "Phần tử có id moon",
            "Chỉ phần tử đầu tiên có class moon"
          ],
          answer: 0,
          explain: "Dấu chấm đại diện cho class. Nó chọn tất cả phần tử mang class đó, không giới hạn số lượng."
        },
        {
          q: "Cách viết selector cho id <code>reactor</code> là gì?",
          options: ["<code>.reactor</code>", "<code>#reactor</code>", "<code>reactor</code>", "<code>@reactor</code>"],
          answer: 1,
          explain: "ID dùng dấu thăng <code>#</code>. Dấu chấm là class; tên trơn là thẻ HTML; <code>@</code> dùng cho at-rule như @media."
        },
        {
          q: "Với HTML <code>&lt;div class=\"card dark\"&gt;</code>, selector nào chỉ chọn khi phần tử có <strong>cả hai</strong> class?",
          options: ["<code>.card .dark</code>", "<code>.card, .dark</code>", "<code>.card.dark</code>", "<code>.card + .dark</code>"],
          answer: 2,
          explain: "<code>.card.dark</code> (không khoảng trắng) yêu cầu đồng thời cả hai class. <code>.card .dark</code> là quan hệ cha–con, <code>.card, .dark</code> là nhóm hai selector."
        },
        {
          q: "Phát biểu nào đúng về class và ID?",
          options: [
            "Class chỉ dùng một lần, ID dùng nhiều lần",
            "Class tái sử dụng cho nhiều phần tử; ID chỉ nên dùng một lần mỗi trang",
            "ID và class có độ ưu tiên bằng nhau",
            "Class viết bằng dấu #, ID viết bằng dấu ."
          ],
          answer: 1,
          explain: "Class sinh ra để tái sử dụng. ID là định danh duy nhất và có độ ưu tiên cao hơn class — điều này được giải thích kỹ ở Trạm 07."
        }
      ],
      log: "Mảnh 02: Những gì giống nhau mang cùng một nhãn; những gì duy nhất mang một mã riêng."
    },

    /* ============================ CHAPTER 3 ============================ */
    {
      id: 3,
      slug: "nhom-va-to-hop",
      title: "Cầu nối không gian",
      subtitle: "Nhóm, con cháu và con trực tiếp",
      orbit: "Quỹ đạo 03",
      accent: "#5eead4",
      accent2: "#14b8a6",
      duration: "14 phút",
      skills: ["Nhóm selector", "Universal *", "Descendant", "Child >"],
      intro:
        "Một mệnh lệnh có thể gọi nhiều trạm cùng lúc. Và khi các module lồng vào nhau như những tầng của một trạm không gian, bạn cần phân biệt: ai nằm <em>bên trong</em> ai, ai là <em>con trực tiếp</em> của ai. Đây là lúc selector bắt đầu có cấu trúc.",
      sections: [
        "<h2><span class='h-num'>01</span>Nhóm selector bằng dấu phẩy</h2>",
        "<p>Muốn áp cùng một style cho nhiều nhóm khác nhau, hãy liệt kê chúng và ngăn bằng dấu phẩy:</p>",
        codeCard(
          "css",
          "titles.css",
          "h1,\nh2,\nh3 {\n  color: #e8eeff;\n  letter-spacing: -0.02em;\n}"
        ),
        "<p>Mỗi dấu phẩy mở ra một “mục tiêu” mới. Có thể trộn bất kỳ loại selector nào: <code>h1, .subtitle, #hero p</code>. Quên một dấu phẩy là cả một nhóm bị bỏ sót.</p>",
        co(
          "tip",
          "Đọc rule theo chiều dọc",
          "Khi thấy dấu phẩy, hãy đọc selector thành nhiều dòng: “h1 và h2 và h3 đều nhận style này”. Điều đó giúp bạn đoán đúng phạm vi trước khi viết."
        ),
        "<h2><span class='h-num'>02</span>Universal selector <code>*</code></h2>",
        "<p><code>*</code> chọn <strong>mọi phần tử</strong>. Nó hữu ích cho những thiết lập nền tảng như reset lề hay đổi cách tính kích thước hộp:</p>",
        codeCard("css", "reset.css", "* {\n  box-sizing: border-box;\n}"),
        co(
          "warn",
          "Mạnh, nhưng đừng lạm dụng",
          "<code>*</code> chạm vào mọi phần tử, kể cả những phần tử bạn chưa nghĩ tới. Chỉ dùng cho thiết lập toàn cục, đừng dùng để trang trí chi tiết."
        ),
        "<h2><span class='h-num'>03</span>Descendant — mọi con cháu bên trong</h2>",
        "<p>Một khoảng trắng giữa hai selector tạo quan hệ <strong>descendant</strong>: chọn phần tử thứ hai nằm bên trong phần tử thứ nhất, ở <em>bất kỳ độ sâu nào</em>.</p>",
        codeCard(
          "html",
          "hangar.html",
          '<section class="hangar">\n  <span>Nhiệt độ: -120°C</span>\n  <div class="bay">\n    <span>Áp suất: 0.8 atm</span>\n  </div>\n</section>\n<span>Ngoài khoang</span>'
        ),
        codeCard(
          "css",
          "hangar.css",
          "/* cả hai span bên trong hangar */\n.hangar span {\n  color: #5eead4;\n}"
        ),
        "<p>Khoảng trắng là một <strong>toán tử</strong>, không phải khoảng nghỉ cho đẹp. <code>.hangar span</code> khác hoàn toàn <code>.hangar</code> và <code>span</code> đứng riêng.</p>",
        "<h2><span class='h-num'>04</span>Child — chỉ con trực tiếp</h2>",
        "<p>Dấu lớn hơn <code>&gt;</code> giới hạn quan hệ ở <strong>con trực tiếp</strong>. Phần tử lồng sâu hơn sẽ không bị chọn:</p>",
        codeCard(
          "css",
          "hangar.css",
          "/* chỉ p là con trực tiếp của .panel */\n.panel > p {\n  border-left: 2px solid #6ee7ff;\n}\n\n/* span ở mọi cấp bên trong .panel */\n.panel span {\n  color: #c9d3ef;\n}"
        ),
        "<div class='demo-box'><div class='demo-head'><span class='live-dot'></span>So sánh bằng mắt</div><div class='demo-body'>" +
          "<div style='font-family:var(--font-mono);font-size:12px;line-height:2;color:#a9b6d8'><span style='color:#5eead4'>section.panel</span><br>" +
          "&nbsp;&nbsp;├─ <span style='color:#6ee7ff'>p</span> ← <b style='color:#5eead4'>.panel &gt; p chọn</b><br>" +
          "&nbsp;&nbsp;├─ div.box<br>" +
          "&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└─ <span style='color:#6ee7ff'>p</span> ← chỉ <b>.panel p</b> chọn<br>" +
          "&nbsp;&nbsp;└─ <span style='color:#6ee7ff'>p</span> ← <b style='color:#5eead4'>.panel &gt; p chọn</b></div>" +
          "</div></div>",
        co(
          "note",
          "Chọn công cụ theo độ chính xác",
          "Cần “mọi thứ bên trong” → dùng khoảng trắng. Cần “chỉ lớp con đầu tiên” → dùng <code>&gt;</code>. Càng chính xác, CSS càng ít tác dụng phụ."
        )
      ].join(""),
      labs: [
        {
          id: "3a",
          title: "Một lệnh, hai tiêu đề",
          prompt: "Chọn <strong>cả h1 và h2</strong> nhưng không chọn h3. Dùng nhóm selector.",
          html:
            "<h1>Sứ mệnh Orion</h1>\n" +
            "<h2>Nhật ký khởi hành</h2>\n" +
            "<h3>Chi tiết kỹ thuật</h3>\n" +
            "<h2>Tín hiệu từ Trái Đất</h2>",
          solution: "h1, h2",
          hint: "Liệt kê hai selector, ngăn bằng dấu phẩy: <code>h1, h2</code>.",
          explanation: "Dấu phẩy mở ra hai mục tiêu độc lập. Thứ tự viết không quan trọng, nhưng dấu phẩy thì bắt buộc."
        },
        {
          id: "3b",
          title: "Quét mọi cảm biến trong khoang",
          prompt: "Chọn <strong>mọi span nằm bên trong</strong> <code>.panel</code> — kể cả span lồng trong div. Span ngoài panel thì không.",
          html:
            '<section class="panel">\n' +
            "  <span>Nhiệt độ: -120°C</span>\n" +
            '  <div class="inner"><span>Áp suất: 0.8 atm</span></div>\n' +
            "  <p>Hệ thống ổn định.</p>\n" +
            "</section>\n" +
            "<span>Cảm biến ngoài khoang</span>",
          solution: ".panel span",
          hint: "Dùng quan hệ descendant: <code>.panel span</code> (có khoảng trắng ở giữa).",
          explanation: "Khoảng trắng chọn mọi span ở bất kỳ độ sâu nào bên trong panel — hai phần tử, không dính span ngoài."
        },
        {
          id: "3c",
          title: "Chỉ con trực tiếp",
          prompt: "Chọn <strong>chỉ các p là con trực tiếp</strong> của <code>.panel</code>. Đoạn văn nằm trong <code>.bay</code> không được chọn.",
          html:
            '<section class="panel">\n' +
            "  <p>Đèn hiệu: xanh</p>\n" +
            '  <div class="bay">\n' +
            "    <p>Khoang lái: trống</p>\n" +
            "  </div>\n" +
            "  <p>Oxy: 21%</p>\n" +
            "</section>",
          solution: ".panel > p",
          hint: "Dùng dấu lớn hơn: <code>.panel &gt; p</code>.",
          explanation: "<code>&gt;</code> chỉ chọn con trực tiếp. Hai đoạn ngoài cùng được chọn, đoạn trong <code>.bay</code> bị bỏ qua."
        }
      ],
      quiz: [
        {
          q: "Dấu phẩy trong <code>h1, h2 { ... }</code> có nghĩa gì?",
          options: [
            "Áp style cho cả h1 và h2",
            "Chỉ áp cho h1 nếu h2 đứng sau",
            "Chọn h2 nằm trong h1",
            "Tạo một thuộc tính mới"
          ],
          answer: 0,
          explain: "Dấu phẩy nhóm nhiều selector độc lập lại với nhau. Cả hai nhóm đều nhận cùng declaration block."
        },
        {
          q: "Khác biệt chính giữa <code>div p</code> và <code>div &gt; p</code> là gì?",
          options: [
            "<code>div p</code> chọn mọi p bên trong; <code>div &gt; p</code> chỉ chọn p là con trực tiếp",
            "<code>div p</code> chọn p đứng sau div",
            "Hai selector hoàn toàn giống nhau",
            "<code>div &gt; p</code> chỉ chọn p đầu tiên"
          ],
          answer: 0,
          explain: "Khoảng trắng là quan hệ con cháu (mọi cấp), dấu <code>&gt;</code> giới hạn ở con trực tiếp."
        },
        {
          q: "Selector <code>*</code> chọn gì?",
          options: ["Mọi phần tử", "Chỉ phần tử đầu tiên", "Chỉ phần tử có class *", "Không chọn gì"],
          answer: 0,
          explain: "Universal selector chọn tất cả phần tử. Nó hữu ích cho reset toàn cục nhưng dễ gây tác dụng phụ nếu lạm dụng."
        },
        {
          q: "<code>nav a</code> sẽ chọn phần tử nào?",
          options: [
            "Mọi liên kết nằm bên trong nav",
            "Chỉ liên kết là con trực tiếp của nav",
            "Mọi nav nằm trong a",
            "Chỉ liên kết đầu tiên trong nav"
          ],
          answer: 0,
          explain: "Không có dấu <code>&gt;</code>, nên đây là quan hệ con cháu: mọi thẻ <code>a</code> ở bất kỳ độ sâu nào bên trong nav."
        }
      ],
      log: "Mảnh 03: Khoảng trống giữa các vì sao cũng là một phần của bản đồ."
    },

    /* ============================ CHAPTER 4 ============================ */
    {
      id: 4,
      slug: "anh-em-va-thuoc-tinh",
      title: "Chòm sao Đồng minh",
      subtitle: "Anh em liền kề và thuộc tính",
      orbit: "Quỹ đạo 04",
      accent: "#f472b6",
      accent2: "#db2777",
      duration: "14 phút",
      skills: ["+ và ~", "Attribute selectors", "Tiền tố / hậu tố giá trị"],
      intro:
        "Các tàu vận tải bay theo đội hình. Đôi khi bạn cần gọi chiếc tàu <em>ngay sau</em> tàu chỉ huy, đôi khi cần gọi <em>mọi chiếc phía sau</em>. Và khi mỗi tàu mang những mã hiệu khác nhau trong thuộc tính HTML, bạn có thể chọn chúng dựa trên chính mã hiệu đó.",
      sections: [
        "<h2><span class='h-num'>01</span>Hai kiểu “anh em”</h2>",
        "<p>Các phần tử cùng cấp có chung một cha được gọi là <strong>anh em</strong>. CSS có hai toán tử để chọn anh em đứng sau:</p>",
        "<div class='table-wrap'><table><thead><tr><th>Toán tử</th><th>Ví dụ</th><th>Chọn</th></tr></thead><tbody>" +
          "<tr><td><code>+</code></td><td><code>h2 + p</code></td><td>Chỉ <b>một</b> phần tử <code>p</code> đứng ngay sau <code>h2</code>, cùng cấp</td></tr>" +
          "<tr><td><code>~</code></td><td><code>h2 ~ p</code></td><td><b>Mọi</b> phần tử <code>p</code> phía sau <code>h2</code>, cùng cấp</td></tr>" +
          "</tbody></table></div>",
        codeCard(
          "html",
          "convoy.html",
          '<div class="convoy">\n  <h2>Tàu chỉ huy</h2>\n  <p>Tàu tiếp nhiên liệu</p>\n  <p>Tàu y tế</p>\n  <div class="cargo">Khoang hàng</div>\n  <p>Tàu hộ tống</p>\n</div>'
        ),
        codeCard(
          "css",
          "convoy.css",
          "/* chỉ tàu tiếp nhiên liệu */\nh2 + p {\n  color: #f472b6;\n}\n\n/* cả ba tàu phía sau */\nh2 ~ p {\n  letter-spacing: 0.02em;\n}"
        ),
        co(
          "note",
          "Cùng cấp là điều kiện tiên quyết",
          "Cả <code>+</code> và <code>~</code> chỉ xét các phần tử cùng cấp (cùng cha). Một đoạn văn lồng trong div khác sẽ không được tính là “em kế tiếp”, dù nó đứng ngay sau về mặt thị giác."
        ),
        "<h2><span class='h-num'>02</span>Chọn theo thuộc tính</h2>",
        "<p>Attribute selector chọn phần tử dựa trên thuộc tính HTML — rất tiện khi nhiều phần tử cùng thẻ nhưng khác vai trò:</p>",
        codeCard(
          "html",
          "links.html",
          '<a href="https://nasa.gov" target="_blank">Trang chủ NASA</a>\n<a href="mission.pdf">Tải tài liệu sứ mệnh</a>\n<input type="checkbox" checked>\n<input type="text" placeholder="Tên phi hành gia">'
        ),
        codeCard(
          "css",
          "links.css",
          "/* mọi liên kết có target=\"_blank\" */\na[target=\"_blank\"] {\n  color: #f472b6;\n}\n\n/* liên kết tải tài liệu PDF */\na[href$=\".pdf\"] {\n  font-weight: 600;\n}\n\n/* mọi ô checkbox */\ninput[type=\"checkbox\"] {\n  accent-color: #a78bfa;\n}"
        ),
        "<div class='table-wrap'><table><thead><tr><th>Cú pháp</th><th>Khớp khi</th><th>Ví dụ</th></tr></thead><tbody>" +
          "<tr><td><code>[disabled]</code></td><td>Có thuộc tính (bất kỳ giá trị)</td><td>Nút bị vô hiệu</td></tr>" +
          "<tr><td><code>[type=\"checkbox\"]</code></td><td>Giá trị khớp chính xác</td><td>Ô chọn</td></tr>" +
          "<tr><td><code>[href^=\"https\"]</code></td><td>Giá trị <b>bắt đầu</b> bằng</td><td>Liên kết bảo mật</td></tr>" +
          "<tr><td><code>[href$=\".pdf\"]</code></td><td>Giá trị <b>kết thúc</b> bằng</td><td>Tệp PDF</td></tr>" +
          "<tr><td><code>[href*=\"nasa\"]</code></td><td>Giá trị <b>chứa</b> chuỗi</td><td>Liên kết về NASA</td></tr>" +
          "</tbody></table></div>",
        co(
          "tip",
          "Dấu ngoặc vuông thay cho tên class",
          "Attribute selector đặc biệt hữu ích khi bạn không kiểm soát được HTML — ví dụ dữ liệu do hệ thống khác sinh ra. Nó cho phép chọn theo dữ liệu, không chỉ theo nhãn."
        ),
        co(
          "warn",
          "Phân biệt = và các toán tử mở rộng",
          "<code>[href=\"https\"]</code> chỉ khớp đúng chuỗi <code>https</code>. Để chọn mọi liên kết bắt đầu bằng https, phải dùng <code>[href^=\"https\"]</code>."
        )
      ].join(""),
      labs: [
        {
          id: "4a",
          title: "Chiếc tàu ngay sau chỉ huy",
          prompt: "Chọn <strong>đoạn văn đứng ngay sau mỗi tiêu đề</strong> trong nhật ký, không chọn các đoạn còn lại.",
          html:
            '<article class="log">\n' +
            "  <h2>Cảnh báo vành đai</h2>\n" +
            "  <p>Mảnh thiên thạch cách 400 km.</p>\n" +
            "  <p>Đã bật lá chắn.</p>\n" +
            "  <h2>Báo cáo nhiên liệu</h2>\n" +
            "  <p>Mức nhiên liệu: 82%.</p>\n" +
            "  <p>Đã lên kế hoạch tiếp nhiên liệu.</p>\n" +
            "</article>",
          solution: "h2 + p",
          hint: "Dùng toán tử <code>+</code> giữa h2 và p, có khoảng trắng hai bên.",
          explanation: "<code>h2 + p</code> chọn đúng một p ngay sau mỗi h2 — hai đoạn cảnh báo và báo cáo, không chọn đoạn phía sau."
        },
        {
          id: "4b",
          title: "Cả đội hình phía sau",
          prompt: "Chọn <strong>mọi đoạn văn cùng cấp đứng sau</strong> tiêu đề — không chỉ đoạn kế tiếp.",
          html:
            '<section class="briefing">\n' +
            "  <p>Đoạn mở đầu trước tiêu đề.</p>\n" +
            "  <h2>Kế hoạch bay</h2>\n" +
            "  <p>Khởi hành lúc 21:00.</p>\n" +
            "  <p>Quỹ đạo chuyển tiếp Hohmann.</p>\n" +
            '  <div class="cargo">Khoang hàng</div>\n' +
            "  <p>Hạ cánh sau 14 ngày.</p>\n" +
            "</section>",
          solution: "h2 ~ p",
          hint: "Dùng toán tử <code>~</code> (dấu ngã): chọn mọi anh em phía sau.",
          explanation: "<code>h2 ~ p</code> chọn cả ba đoạn phía sau h2, bất kể có phần tử khác chen giữa. Đoạn mở đầu đứng trước không bị chọn."
        },
        {
          id: "4c",
          title: "Tải tài liệu sứ mệnh",
          prompt: "Chỉ chọn liên kết trỏ tới tệp <strong>.pdf</strong>.",
          html:
            '<div class="downloads">\n' +
            '  <a href="https://nasa.gov">Trang chủ NASA</a>\n' +
            '  <a href="mission.pdf">Tải tài liệu sứ mệnh</a>\n' +
            '  <a href="mailto:crew@nova.space">Gửi thư cho phi hành đoàn</a>\n' +
            "</div>",
          solution: 'a[href$=".pdf"]',
          hint: "Dùng attribute selector với hậu tố: <code>[href$=\".pdf\"]</code>.",
          explanation: "Toán tử <code>$=</code> kiểm tra phần cuối giá trị. Chỉ liên kết kết thúc bằng <code>.pdf</code> được chọn."
        }
      ],
      quiz: [
        {
          q: "Toán tử <code>+</code> trong <code>h2 + p</code> chọn gì?",
          options: [
            "Phần tử p đứng ngay sau h2, cùng cấp",
            "Mọi p phía sau h2",
            "p nằm trong h2",
            "p đứng trước h2"
          ],
          answer: 0,
          explain: "<code>+</code> là adjacent sibling: chỉ một phần tử kế tiếp, cùng cấp."
        },
        {
          q: "Toán tử <code>~</code> khác <code>+</code> ở điểm nào?",
          options: [
            "Chọn mọi anh em phía sau, không chỉ phần tử kế tiếp",
            "Chọn phần tử con bên trong",
            "Chọn phần tử đứng trước",
            "Chọn mọi phần tử trên trang"
          ],
          answer: 0,
          explain: "<code>~</code> là general sibling: quét toàn bộ anh em phía sau cùng cấp, bỏ qua các phần tử khác chen giữa."
        },
        {
          q: "Selector nào chọn ô checkbox?",
          options: [
            "<code>input[type=\"checkbox\"]</code>",
            "<code>input.checkbox</code>",
            "<code>#checkbox</code>",
            "<code>checkbox</code>"
          ],
          answer: 0,
          explain: "Ô checkbox thường có <code>type=\"checkbox\"</code>. Attribute selector kiểm tra chính xác giá trị thuộc tính."
        },
        {
          q: "<code>a[href^=\"https\"]</code> chọn liên kết nào?",
          options: [
            "Liên kết có href bắt đầu bằng https",
            "Liên kết có href kết thúc bằng https",
            "Liên kết có href chứa https ở giữa",
            "Chỉ liên kết có href đúng bằng https"
          ],
          answer: 0,
          explain: "<code>^=</code> kiểm tra phần đầu của giá trị. <code>$=</code> kiểm tra phần cuối, <code>*=</code> kiểm tra chuỗi con."
        }
      ],
      log: "Mảnh 04: Những chiếc tàu không cần tên riêng — chỉ cần đứng đúng vị trí và mang đúng mã hiệu."
    },

    /* ============================ CHAPTER 5 ============================ */
    {
      id: 5,
      slug: "pseudo-class",
      title: "Cổng trạng thái",
      subtitle: "Hover, focus và vị trí",
      orbit: "Quỹ đạo 05",
      accent: "#fbbf24",
      accent2: "#f59e0b",
      duration: "15 phút",
      skills: [":hover / :focus", ":first-child / :nth-child", ":not()"],
      intro:
        "Giao diện không phải một bức ảnh tĩnh. Nút sáng lên khi bạn rê chuột, ô nhập phát sáng khi được chọn, mục menu đầu tiên có gạch nhấn. Những trạng thái sống động này được điều khiển bằng <strong>pseudo-class</strong> — một dấu hai chấm và tên trạng thái.",
      sections: [
        "<h2><span class='h-num'>01</span>Trạng thái tương tác</h2>",
        "<p>Pseudo-class mô tả một trạng thái <em>tạm thời</em> của phần tử. Ba trạng thái bạn sẽ dùng nhiều nhất là <code>:hover</code> (rê chuột), <code>:focus</code> (được chọn bằng bàn phím hoặc click) và <code>:active</code> (đang nhấn giữ).</p>",
        codeCard(
          "css",
          "controls.css",
          ".btn:hover {\n  transform: translateY(-2px);\n}\n\n.btn:focus-visible {\n  outline: 2px solid #fbbf24;\n  outline-offset: 3px;\n}\n\n.btn:active {\n  transform: translateY(0);\n}"
        ),
        "<div class='demo-box'><div class='demo-head'><span class='live-dot'></span>Demo tương tác — rê chuột và click thử</div><div class='demo-body'>" +
          "<div class='hover-demo'><div class='hover-card'><div class='hc-tag'>:hover</div><h4>Rê chuột lên thẻ này</h4><p>Viền sáng và thẻ nhích lên — toàn bộ do CSS, không một dòng JavaScript.</p></div>" +
          "<div style='flex:1 1 200px'><div class='hc-tag' style='font-family:var(--font-mono);font-size:9px;letter-spacing:.14em;color:var(--amber);text-transform:uppercase;margin-bottom:9px'>:focus</div><input class='focus-demo-input' placeholder='Click vào đây rồi gõ thử…'><p style='font-size:12px;color:var(--muted);margin-top:9px;line-height:1.65'>Ô nhập này sáng viền và có vòng focus khi được chọn.</p></div></div>" +
          "</div></div>",
        co(
          "tip",
          "Nên dùng :focus-visible",
          "<code>:focus</code> kích hoạt cả khi click chuột; <code>:focus-visible</code> chủ yếu dành cho điều hướng bàn phím. Dùng <code>:focus-visible</code> giúp giao diện sạch hơn mà vẫn thân thiện với người dùng bàn phím."
        ),
        "<h2><span class='h-num'>02</span>Vị trí trong danh sách</h2>",
        "<p>Nhóm pseudo-class cấu trúc dựa vào vị trí của phần tử trong cha của nó:</p>",
        codeCard(
          "css",
          "menu.css",
          "li:first-child {\n  color: #fbbf24;\n}\n\nli:last-child {\n  color: #f472b6;\n}\n\n/* con thứ 3, đếm từ 1 */\nli:nth-child(3) {\n  font-weight: 600;\n}\n\n/* các vị trí lẻ: 1, 3, 5… */\nli:nth-child(odd) {\n  background: rgba(251, 191, 36, 0.06);\n}"
        ),
        "<div class='table-wrap'><table><thead><tr><th>Viết</th><th>Chọn vị trí</th></tr></thead><tbody>" +
          "<tr><td><code>:first-child</code></td><td>Con đầu tiên của cha</td></tr>" +
          "<tr><td><code>:last-child</code></td><td>Con cuối cùng</td></tr>" +
          "<tr><td><code>:nth-child(3)</code></td><td>Con thứ 3</td></tr>" +
          "<tr><td><code>:nth-child(odd)</code></td><td>Vị trí 1, 3, 5…</td></tr>" +
          "<tr><td><code>:nth-child(2n)</code></td><td>Vị trí 2, 4, 6… (tương đương even)</td></tr>" +
          "<tr><td><code>:nth-child(3n + 1)</code></td><td>Vị trí 1, 4, 7…</td></tr>" +
          "</tbody></table></div>",
        co(
          "warn",
          ":first-child không có nghĩa “phần tử đầu tiên của class”",
          "<code>p:first-child</code> nghĩa là “phần tử là con đầu tiên của cha nó <b>và</b> là thẻ p”. Nếu một tiêu đề đứng trước đoạn văn, đoạn văn đó không phải first-child — dù nó là đoạn văn đầu tiên."
        ),
        "<h2><span class='h-num'>03</span>:not() — loại trừ</h2>",
        "<p><code>:not(...)</code> chọn những phần tử <strong>không</strong> khớp điều kiện bên trong. Đây là cách gọn nhất để nói “tất cả, trừ cái này”:</p>",
        codeCard(
          "css",
          "cards.css",
          ".card:not(.active) {\n  opacity: 0.6;\n}\n\n/* mọi li trừ li đầu tiên */\nli:not(:first-child) {\n  border-top: 1px solid #24304f;\n}"
        ),
        "<p>Bạn có thể lồng pseudo-class trong <code>:not()</code>, ví dụ <code>li:not(:first-child)</code>. Nhờ vậy chỉ một dòng đã diễn đạt được “tất cả các mục sau mục đầu”.</p>",
        co(
          "note",
          "Một dấu hai chấm cho pseudo-class",
          "Pseudo-class dùng <code>:</code>. Pseudo-element — nội dung ảo như <code>::before</code> — dùng <code>::</code>. Ở trạm tiếp theo, bạn sẽ thấy sự khác biệt này rất rõ."
        )
      ].join(""),
      labs: [
        {
          id: "5a",
          title: "Mục menu đầu tiên",
          prompt: "Chọn <strong>chỉ mục đầu tiên</strong> trong menu bằng pseudo-class cấu trúc.",
          html:
            '<ul class="menu">\n  <li>Khởi động</li>\n  <li>Điều hướng</li>\n  <li>Liên lạc</li>\n  <li>Ngủ đông</li>\n</ul>',
          solution: "li:first-child",
          hint: "Ghép <code>li</code> với pseudo-class <code>:first-child</code>.",
          explanation: "Mục đầu tiên trong danh sách là con đầu tiên của ul, nên <code>li:first-child</code> chọn chính xác nó."
        },
        {
          id: "5b",
          title: "Mục thứ ba",
          prompt: "Chọn <strong>mục ở vị trí thứ 3</strong> trong danh sách quy trình.",
          html:
            '<ol class="checklist">\n  <li>Kiểm tra thân tàu</li>\n  <li>Nạp nhiên liệu</li>\n  <li>Hiệu chuẩn la bàn sao</li>\n  <li>Đóng cửa khoang</li>\n  <li>Khởi động động cơ</li>\n</ol>',
          solution: "li:nth-child(3)",
          hint: "Dùng <code>:nth-child(3)</code>. Nhớ rằng vị trí đếm từ 1.",
          explanation: "<code>li:nth-child(3)</code> chọn mục thứ ba, bất kể nội dung là gì. Đếm từ 1 chứ không phải 0."
        },
        {
          id: "5c",
          title: "Các khoang chưa kích hoạt",
          prompt: "Chọn <strong>các thẻ card không có class active</strong>. Khoang chỉ huy đang active phải được bỏ qua.",
          html:
            '<article class="card">Khoang nghỉ</article>\n' +
            '<article class="card active">Khoang chỉ huy</article>\n' +
            '<article class="card">Khoang quan sát</article>\n' +
            '<div class="panel">Hành lang</div>',
          solution: ".card:not(.active)",
          hint: "Kết hợp <code>.card</code> với <code>:not(.active)</code>.",
          explanation: "<code>:not()</code> loại trừ phần tử khớp điều kiện. Hai card không active được chọn; card active và panel không bị đụng tới."
        }
      ],
      quiz: [
        {
          q: "<code>:hover</code> kích hoạt khi nào?",
          options: [
            "Khi người dùng rê chuột lên phần tử",
            "Khi phần tử được nhấn giữ",
            "Khi phần tử nằm ngoài màn hình",
            "Khi trang tải xong"
          ],
          answer: 0,
          explain: "<code>:hover</code> là trạng thái rê chuột. <code>:active</code> là đang nhấn, còn <code>:focus</code> là đang được chọn (click hoặc bàn phím)."
        },
        {
          q: "<code>li:nth-child(2n)</code> chọn những mục nào?",
          options: [
            "Các vị trí chẵn: 2, 4, 6…",
            "Các vị trí lẻ: 1, 3, 5…",
            "Chỉ mục thứ 2",
            "Mọi mục"
          ],
          answer: 0,
          explain: "<code>2n</code> tạo dãy 2, 4, 6… tức các vị trí chẵn. Dùng <code>odd</code> hoặc <code>2n + 1</code> cho vị trí lẻ."
        },
        {
          q: "<code>p:first-child</code> có nghĩa chính xác là gì?",
          options: [
            "Phần tử p là con đầu tiên của cha nó",
            "Đoạn văn đầu tiên trên trang",
            "Đoạn văn đầu tiên có class",
            "Mọi đoạn văn"
          ],
          answer: 0,
          explain: "Pseudo-class xét quan hệ với cha. Nếu có phần tử khác đứng trước p trong cùng cha, p đó không còn là first-child."
        },
        {
          q: "Muốn chọn nút <strong>không</strong> có class active, viết thế nào?",
          options: [
            "<code>button:not(.active)</code>",
            "<code>button.no-active</code>",
            "<code>button ! .active</code>",
            "<code>button:without(.active)</code>"
          ],
          answer: 0,
          explain: "<code>:not(.active)</code> loại trừ phần tử có class active. Đây là pseudo-class phủ định chuẩn của CSS."
        }
      ],
      log: "Mảnh 05: Trạm không chỉ có một trạng thái. Nó thở, sáng, và đáp lại bàn tay người chạm vào."
    },

    /* ============================ CHAPTER 6 ============================ */
    {
      id: 6,
      slug: "pseudo-element",
      title: "Mảnh hồn ẩn giấu",
      subtitle: "Pseudo-element và nội dung ảo",
      orbit: "Quỹ đạo 06",
      accent: "#f0abfc",
      accent2: "#c026d3",
      duration: "16 phút",
      skills: ["::before / ::after", "::first-letter", "::selection / ::placeholder"],
      intro:
        "Có những thứ trên giao diện không hề tồn tại trong HTML: một dấu chấm phát sáng trước huy hiệu, chữ cái đầu phóng to như tiêu đề tạp chí, màu nền khi bạn bôi đen văn bản. Chúng được sinh ra bởi <strong>pseudo-element</strong> — lớp “hồn ảo” do CSS vẽ thêm.",
      sections: [
        "<h2><span class='h-num'>01</span>::before và ::after</h2>",
        "<p>Hai pseudo-element này chèn nội dung ảo vào <em>trước</em> hoặc <em>sau</em> nội dung thật của phần tử. Chúng bắt buộc phải có thuộc tính <code>content</code> — kể cả khi nội dung là chuỗi rỗng:</p>",
        codeCard(
          "css",
          "signal.css",
          ".badge::before {\n  content: \"\";\n  display: inline-block;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #5eead4;\n  box-shadow: 0 0 10px #5eead4;\n  margin-right: 8px;\n}\n\n.badge::after {\n  content: \" →\";\n  color: #6ee7ff;\n}"
        ),
        "<div class='demo-box'><div class='demo-head'><span class='live-dot'></span>Nội dung ảo — không có trong HTML</div><div class='demo-body'>" +
          "<style>.demo-badge{display:inline-flex;align-items:center;font-family:var(--font-mono);font-size:10px;letter-spacing:.12em;color:#d9f8ff;border:1px solid rgba(94,234,212,.3);border-radius:999px;padding:6px 12px;background:rgba(94,234,212,.06)}.demo-badge::before{content:\"\";width:7px;height:7px;border-radius:50%;background:#5eead4;box-shadow:0 0 10px #5eead4;margin-right:8px}.demo-badge::after{content:\" →\";color:#6ee7ff}</style>" +
          "<span class='demo-badge'>TÍN HIỆU MỚI</span><p style='font-size:11.5px;color:var(--faint);margin-top:12px'>Chấm sáng và mũi tên đều do <code>::before</code> / <code>::after</code> vẽ. Trong HTML chỉ có chữ “TÍN HIỆU MỚI”.</p>" +
          "</div></div>",
        co(
          "warn",
          "Đừng quên content",
          "Nếu thiếu <code>content</code>, <code>::before</code> và <code>::after</code> không hiển thị gì. Đây là lỗi phổ biến nhất khi mới học pseudo-element — và CSS cũng không báo lỗi."
        ),
        "<h2><span class='h-num'>02</span>Trang trí văn bản</h2>",
        "<p>Một số pseudo-element nhắm vào phần chữ bên trong phần tử thay vì chèn thêm nội dung:</p>",
        codeCard(
          "css",
          "text.css",
          "p::first-letter {\n  font-size: 2.4em;\n  color: #f0abfc;\n  float: left;\n  margin-right: 6px;\n}\n\np::first-line {\n  letter-spacing: 0.02em;\n}\n\n::selection {\n  background: rgba(240, 171, 252, 0.35);\n  color: #fff;\n}\n\ninput::placeholder {\n  color: #7d89ad;\n}"
        ),
        "<div class='table-wrap'><table><thead><tr><th>Pseudo-element</th><th>Tác động</th></tr></thead><tbody>" +
          "<tr><td><code>::first-letter</code></td><td>Chữ cái đầu tiên</td></tr>" +
          "<tr><td><code>::first-line</code></td><td>Dòng đầu tiên của khối văn bản</td></tr>" +
          "<tr><td><code>::selection</code></td><td>Đoạn văn bản đang được bôi đen</td></tr>" +
          "<tr><td><code>::placeholder</code></td><td>Chữ gợi ý trong ô nhập</td></tr>" +
          "<tr><td><code>::marker</code></td><td>Dấu đầu dòng của danh sách</td></tr>" +
          "</tbody></table></div>",
        co(
          "note",
          "Hai dấu hai chấm",
          "Pseudo-element chuẩn dùng <code>::</code>. Trình duyệt vẫn chấp nhận cách viết một dấu hai chấm cũ (<code>:before</code>) để tương thích, nhưng hãy dùng <code>::</code> để phân biệt rõ với pseudo-class."
        ),
        "<h2><span class='h-num'>03</span>Phần ảo, không phải phần tử thật</h2>",
        "<p>Nội dung do <code>::before</code> tạo ra không nằm trong DOM. Bạn không thể chọn nó bằng JavaScript, không thể copy như văn bản thật, và trình đọc màn hình thường bỏ qua. Vì vậy, đừng dùng pseudo-element để chứa nội dung <strong>quan trọng</strong> — chỉ dùng cho trang trí hoặc chi tiết phụ.</p>",
        "<p>Ở lab bên dưới, bạn sẽ viết CSS thật và xem kết quả ngay trong khung preview. Đây là lần đầu bạn viết rule hoàn chỉnh thay vì chỉ một selector.</p>"
      ].join(""),
      labs: [
        {
          id: "6a",
          type: "css",
          title: "Chữ cái đầu phóng đại",
          prompt: "Viết CSS để <strong>chữ cái đầu tiên</strong> của đoạn truyền tin có cỡ chữ lớn hơn và màu nhấn. Yêu cầu tối thiểu: dùng <code>::first-letter</code> và đặt <code>font-size</code>.",
          html:
            '<blockquote class="transmission">\n  <p>Chúng tôi đã vượt qua vành đai tiểu hành tinh. Tín hiệu từ Trái Đất đang mạnh dần.</p>\n</blockquote>',
          baseCss:
            "body{margin:0;padding:26px;font-family:system-ui,sans-serif;background:#0a0f22;color:#c9d3ef}" +
            ".transmission{margin:0;padding:20px;border-left:2px solid #f0abfc;background:rgba(240,171,252,.05);border-radius:0 10px 10px 0}" +
            ".transmission p{margin:0;font-size:14px;line-height:1.8}",
          starter: "/* Viết rule cho p::first-letter ở đây */\n",
          requirements: [
            { label: "Selector dùng <code>::first-letter</code>", selector: /::?first-letter\b/i, needMatch: false },
            { label: "Rule đó đặt <code>font-size</code>", selector: /::?first-letter\b/i, props: ["font-size"], needMatch: false }
          ],
          solution:
            "p::first-letter {\n  font-size: 46px;\n  color: #f0abfc;\n  float: left;\n  line-height: 1;\n  margin-right: 8px;\n}",
          hint: "Một rule duy nhất: selector <code>p::first-letter</code>, bên trong đặt <code>font-size: 46px;</code> (số càng lớn càng rõ). Có thể thêm <code>color</code> và <code>float: left</code>.",
          explanation: "Chữ cái đầu được vẽ lớn như chữ drop-cap của tạp chí — hoàn toàn bằng CSS."
        },
        {
          id: "6b",
          type: "css",
          title: "Chấm hiệu trước huy hiệu",
          prompt: "Dùng <code>.badge::before</code> để chèn một chấm tròn phát sáng trước chữ. Rule cần có <code>content</code> và <code>background</code>.",
          html: '<span class="badge">TÍN HIỆU MỚI</span>',
          baseCss:
            "body{margin:0;padding:30px;font-family:system-ui,sans-serif;background:#0a0f22;color:#d9f8ff}" +
            ".badge{display:inline-flex;align-items:center;font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.14em;border:1px solid rgba(94,234,212,.3);border-radius:999px;padding:8px 14px;background:rgba(94,234,212,.06)}",
          starter: "/* Tạo chấm tròn bằng .badge::before */\n",
          requirements: [
            { label: "Selector dùng <code>.badge::before</code>", selector: /\.badge\s*::?before\b/i, needMatch: false },
            { label: "Có thuộc tính <code>content</code>", selector: /\.badge\s*::?before\b/i, props: ["content"], needMatch: false },
            { label: "Có <code>background</code>", selector: /\.badge\s*::?before\b/i, props: ["background", "background-color"], needMatch: false }
          ],
          solution:
            ".badge::before {\n  content: \"\";\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #5eead4;\n  box-shadow: 0 0 10px #5eead4;\n  margin-right: 8px;\n}",
          hint: "Nội dung rỗng vẫn cần <code>content: \"\";</code>. Đặt <code>display: inline-block</code>, kích thước, <code>border-radius: 50%</code> và màu nền.",
          explanation: "Chấm sáng là nội dung ảo, không xuất hiện trong HTML — nhưng người dùng vẫn nhìn thấy."
        },
        {
          id: "6c",
          type: "css",
          title: "Màu khi bôi đen",
          prompt: "Đổi màu nền của đoạn văn bản khi người dùng bôi đen bằng <code>::selection</code>. Cần có thuộc tính <code>background</code> và <code>color</code>.",
          html:
            '<p class="readout">Kéo chuột để bôi đen dòng này và xem màu lựa chọn thay đổi. Đây là một chi tiết nhỏ nhưng khiến giao diện có cá tính.</p>',
          baseCss:
            "body{margin:0;padding:26px;font-family:system-ui,sans-serif;background:#0a0f22;color:#c9d3ef}" +
            ".readout{font-size:15px;line-height:1.9;max-width:520px}",
          starter: "/* ::selection { ... } */\n",
          requirements: [
            { label: "Selector dùng <code>::selection</code>", selector: /::selection\b/i, needMatch: false },
            { label: "Đặt <code>background</code>", selector: /::selection\b/i, props: ["background", "background-color"], needMatch: false },
            { label: "Đặt <code>color</code>", selector: /::selection\b/i, props: ["color"], needMatch: false }
          ],
          solution: "::selection {\n  background: #f0abfc;\n  color: #170b1f;\n}",
          hint: "Viết <code>::selection { background: #f0abfc; color: #170b1f; }</code>. Màu nền đậm, chữ tối để dễ đọc.",
          explanation: "Màu bôi đen áp dụng cho mọi văn bản trên trang — một chi tiết nhỏ nhưng đầy phong cách."
        }
      ],
      quiz: [
        {
          q: "<code>::before</code> bắt buộc phải có thuộc tính nào để hiển thị?",
          options: ["<code>content</code>", "<code>display</code>", "<code>position</code>", "<code>color</code>"],
          answer: 0,
          explain: "Nếu thiếu <code>content</code> (kể cả chuỗi rỗng), pseudo-element <code>::before</code> / <code>::after</code> không được tạo ra."
        },
        {
          q: "<code>p::first-letter</code> tác động lên gì?",
          options: [
            "Chữ cái đầu tiên của đoạn văn",
            "Dòng đầu tiên của đoạn văn",
            "Mọi chữ cái đầu dòng",
            "Chữ cái đầu tiên của cả trang"
          ],
          answer: 0,
          explain: "<code>::first-letter</code> chỉ chạm vào ký tự đầu tiên. <code>::first-line</code> mới tác động cả dòng đầu."
        },
        {
          q: "Pseudo-element được viết bằng ký hiệu nào (chuẩn hiện đại)?",
          options: ["<code>::</code>", "<code>:</code>", "<code>#</code>", "<code>@</code>"],
          answer: 0,
          explain: "Pseudo-element dùng hai dấu hai chấm <code>::</code>, còn pseudo-class dùng một dấu <code>:</code>."
        },
        {
          q: "<code>::selection</code> thay đổi điều gì?",
          options: [
            "Màu của đoạn văn bản đang được bôi đen",
            "Màu của liên kết đã ghé thăm",
            "Màu chữ gợi ý trong ô nhập",
            "Màu nền của toàn trang"
          ],
          answer: 0,
          explain: "<code>::selection</code> chỉ áp dụng cho vùng văn bản người dùng bôi đen. Chữ gợi ý trong ô nhập là <code>::placeholder</code>."
        }
      ],
      log: "Mảnh 06: Không phải thứ gì tồn tại cũng nằm trong bản đồ. Có những thứ chỉ hiện ra khi được gọi tên."
    },

    /* ============================ CHAPTER 7 ============================ */
    {
      id: 7,
      slug: "do-uu-tien",
      title: "Trọng lực ưu tiên",
      subtitle: "Specificity, cascade và kế thừa",
      orbit: "Quỹ đạo 07",
      accent: "#93c5fd",
      accent2: "#3b82f6",
      duration: "18 phút",
      skills: ["Specificity", "Cascade", "Kế thừa", "!important"],
      intro:
        "Khi hai rule cùng nhắm một phần tử và ra hai mệnh lệnh khác nhau, hệ thống phải chọn một. Ai thắng? Câu trả lời nằm ở <strong>độ ưu tiên</strong> (specificity) và <strong>thứ tự thác đổ</strong> (cascade). Hiểu luật này, bạn sẽ không còn phải đoán mò khi CSS “không chịu nghe lời”.",
      sections: [
        "<h2><span class='h-num'>01</span>Ba con số quyết định</h2>",
        "<p>Specificity là một bộ ba số <code>(a, b, c)</code> được tính từ selector:</p>",
        "<div class='table-wrap'><table><thead><tr><th>Thành phần</th><th>Ví dụ</th><th>Điểm</th></tr></thead><tbody>" +
          "<tr><td>ID</td><td><code>#latest</code></td><td><b style='color:var(--magenta)'>(1,0,0)</b></td></tr>" +
          "<tr><td>Class, attribute, pseudo-class</td><td><code>.log</code>, <code>[type=\"text\"]</code>, <code>:hover</code></td><td><b style='color:var(--violet)'>(0,1,0)</b></td></tr>" +
          "<tr><td>Thẻ, pseudo-element</td><td><code>p</code>, <code>::before</code></td><td><b style='color:var(--cyan)'>(0,0,1)</b></td></tr>" +
          "<tr><td>Universal</td><td><code>*</code></td><td><b>(0,0,0)</b></td></tr>" +
          "</tbody></table></div>",
        "<p>Các con số cộng dồn theo từng cột: <code>#latest .log</code> = (1,1,0); <code>p.log</code> = (0,1,1); <code>.a .b .c</code> = (0,3,0). So sánh từ trái sang phải: một ID luôn thắng vô số class.</p>",
        "<div class='spec-tool' id='specTool'>" +
          "<div class='st-head'><h3>Máy đo độ ưu tiên</h3><span class='chip violet'>CÔNG CỤ</span></div>" +
          "<div class='spec-input'><span class='st-prefix'>selector</span><input id='specInput' type='text' value='.hero .btn:not(.ghost)' spellcheck='false' autocomplete='off' aria-label='Nhập selector để tính độ ưu tiên'></div>" +
          "<div class='spec-examples'><button data-spec='p'>p</button><button data-spec='.card p'>.card p</button><button data-spec='#hero .btn'>#hero .btn</button><button data-spec='.nav a:hover'>.nav a:hover</button><button data-spec='.card:not(.active)'>.card:not(.active)</button><button data-spec='li:nth-child(2n + 1)'>li:nth-child(2n+1)</button></div>" +
          "<div class='spec-output'><div class='spec-score'><div class='spec-digit a' id='specA'><b>0</b><span>ID</span></div><div class='spec-digit b' id='specB'><b>3</b><span>Class</span></div><div class='spec-digit c' id='specC'><b>0</b><span>Element</span></div></div>" +
          "<div class='spec-bars'><div class='spec-bar-row a'><span>ID</span><div class='bar-track'><i id='specBarA'></i></div></div><div class='spec-bar-row b'><span>CLASS</span><div class='bar-track'><i id='specBarB'></i></div></div><div class='spec-bar-row c'><span>ELEM</span><div class='bar-track'><i id='specBarC'></i></div></div></div></div>" +
          "<div class='spec-error' id='specError'>Selector chưa hợp lệ. Kiểm tra lại dấu ngoặc hoặc ký tự lạ.</div>" +
          "<div class='spec-note'>Kết quả mang tính ước lượng cho mục đích học tập. :not() lấy độ ưu tiên lớn nhất của selector bên trong; :where() có độ ưu tiên bằng 0.</div>" +
          "</div>",
        "<h2><span class='h-num'>02</span>Khi hòa điểm: rule sau thắng</h2>",
        "<p>Cascade đọc CSS từ trên xuống. Nếu hai rule có độ ưu tiên bằng nhau, rule nằm <strong>sau</strong> trong file sẽ thắng:</p>",
        codeCard(
          "css",
          "conflict.css",
          ".signal {\n  color: #fbbf24;\n}\n\n/* cùng độ ưu tiên (0,1,0), nhưng nằm sau → thắng */\n.signal {\n  color: #5eead4;\n}"
        ),
        "<p>Đó cũng là lý do thứ tự import file CSS quan trọng: file viết sau có thể ghi đè file trước. Còn inline style (<code>style=\"...\"</code> ngay trên thẻ) mạnh hơn mọi selector thường.</p>",
        "<h2><span class='h-num'>03</span>Kế thừa</h2>",
        "<p>Một số thuộc tính liên quan đến chữ được truyền từ phần tử cha xuống con nếu con không tự đặt:</p>",
        "<ul><li><strong>Kế thừa:</strong> <code>color</code>, <code>font-family</code>, <code>font-size</code>, <code>line-height</code>, <code>letter-spacing</code>…</li>" +
          "<li><strong>Không kế thừa:</strong> <code>margin</code>, <code>padding</code>, <code>border</code>, <code>background</code>, <code>width</code>…</li></ul>",
        codeCard(
          "css",
          "inherit.css",
          "body {\n  color: #c9d3ef;\n  font-family: system-ui, sans-serif;\n}\n\n/* p kế thừa color & font-family từ body */\n/* nhưng margin/padding của p KHÔNG lấy từ body */"
        ),
        co(
          "warn",
          "!important không phải giải pháp",
          "<code>!important</code> buộc một declaration thắng mọi thứ (trừ !important khác có độ ưu tiên cao hơn). Dùng nó như phanh khẩn cấp, đừng dùng như động cơ. Lạm dụng sẽ khiến CSS về sau gần như không thể ghi đè."
        ),
        co(
          "tip",
          "Giữ specificity thấp",
          "Selector càng đơn giản càng dễ bảo trì. Ưu tiên class, tránh id trong CSS giao diện, và hạn chế selector dài như <code>#page .content .card .title a</code>. Nếu phải chiến đấu với specificity, hãy kiểm tra lại kiến trúc chứ đừng thêm <code>!important</code>."
        )
      ].join(""),
      labs: [
        {
          id: "7a",
          type: "css",
          title: "Tăng độ ưu tiên đúng cách",
          prompt: "Base CSS đang tô nút thành màu xám bằng <code>.panel .btn</code> (0,2,0). Viết một rule cho <code>.btn</code> có specificity <strong>ít nhất (0,2,0)</strong>, không dùng ID và không dùng <code>!important</code>, để đổi màu chữ.",
          html: '<div class="panel"><button class="btn">Kích hoạt lá chắn</button></div>',
          baseCss:
            "body{margin:0;padding:30px;font-family:system-ui,sans-serif;background:#0a0f22;color:#c9d3ef}" +
            ".panel{padding:22px;border:1px solid #202a46;border-radius:12px;background:#10162c}" +
            ".panel .btn{color:#94a3b8;padding:10px 16px;border-radius:8px;border:1px solid #33405f;background:#1a2340;font:inherit;font-size:13px}",
          starter: "/* Viết selector mạnh hơn .panel .btn (0,2,0) */\n/* Không dùng #id, không dùng !important */\n",
          requirements: [
            { label: "Rule nhắm tới <code>.btn</code>", selector: /\.btn\b/, needMatch: true },
            { label: "Đặt <code>color</code>", selector: /\.btn\b/, props: ["color"], needMatch: true },
            { label: "Specificity class ≥ 2, không có ID", selector: /\.btn\b/, minClasses: 2, maxIds: 0, needMatch: true }
          ],
          forbid: /!important/i,
          forbidLabel: "Không dùng <code>!important</code> — hãy dùng selector có đủ độ ưu tiên.",
          solution: ".panel .btn {\n  color: #6ee7ff;\n}",
          hint: "Thêm một class phía trước: <code>.panel .btn { color: #6ee7ff; }</code>. Selector này có (0,2,0) và nằm sau base nên thắng. Không cần ID.",
          explanation: "Hai class (0,2,0) đủ để hòa với base; vì rule của bạn được nạp sau, cascade cho bạn thắng."
        },
        {
          id: "7b",
          type: "css",
          title: "Ghi đè một ID-rule",
          prompt: "Base CSS có <code>#cta .btn-primary</code> tô nút màu xám — specificity (1,1,0). Hãy làm nút thành màu vàng <code>#fbbf24</code> <strong>mà không dùng !important</strong>.",
          html: '<div class="hero"><div id="cta"><button class="btn-primary">Đặt chỗ ngay</button></div></div>',
          baseCss:
            "body{margin:0;padding:30px;font-family:system-ui,sans-serif;background:#0a0f22;color:#c9d3ef}" +
            ".hero{padding:26px;border:1px solid #202a46;border-radius:12px;background:linear-gradient(150deg,#101a36,#0c1126)}" +
            ".btn-primary{padding:11px 18px;border-radius:999px;border:0;background:#2b3554;color:#e8eeff;font:inherit;font-size:13px}" +
            "#cta .btn-primary{color:#94a3b8}",
          starter: "/* Màu mong muốn: #fbbf24 — không dùng !important */\n",
          requirements: [
            { label: "Nút hiển thị màu vàng #fbbf24", computed: { selector: "#cta .btn-primary", prop: "color", value: "rgb(251, 191, 36)" }, apply: true }
          ],
          forbid: /!important/i,
          forbidLabel: "Không dùng <code>!important</code> — hãy học cách thắng bằng specificity/cascade.",
          solution: "#cta .btn-primary {\n  color: #fbbf24;\n}",
          hint: "Cần selector có độ ưu tiên tương đương hoặc cao hơn (1,1,0), ví dụ <code>#cta .btn-primary</code>. Vì rule của bạn nạp sau base, cùng độ ưu tiên là đủ thắng.",
          explanation: "Bạn vừa thắng một ID-rule bằng đúng (1,1,0) + thứ tự nạp sau. Không cần đến !important."
        }
      ],
      quiz: [
        {
          q: "Phần tử có <code>class=\"log\"</code> và <code>id=\"latest\"</code>. Rule nào thắng giữa <code>.log { color: red }</code> và <code>#latest { color: blue }</code>?",
          options: ["<code>#latest</code> — ID mạnh hơn", "<code>.log</code> — class mạnh hơn", "Hòa, không màu nào được áp", "Rule viết trước luôn thắng"],
          answer: 0,
          explain: "ID có specificity (1,0,0), class có (0,1,0). ID thắng ở cột đầu tiên, bất kể thứ tự."
        },
        {
          q: "Selector nào có specificity cao hơn?",
          options: [
            "<code>.hero .btn</code> (0,2,0)",
            "<code>button</code> (0,0,1)",
            "<code>.btn</code> (0,1,0)",
            "<code>button.btn</code> (0,1,1)"
          ],
          answer: 0,
          explain: "(0,2,0) có hai class; (0,1,1) chỉ một class; hai selector còn lại còn yếu hơn. So sánh từ trái sang phải: 2 class > 1 class."
        },
        {
          q: "Hai rule cùng độ ưu tiên nhắm một phần tử. Rule nào thắng?",
          options: ["Rule xuất hiện sau trong CSS", "Rule xuất hiện trước", "Rule dài hơn", "Không rule nào, phần tử giữ mặc định"],
          answer: 0,
          explain: "Khi specificity hòa, cascade dùng thứ tự khai báo: rule sau ghi đè rule trước."
        },
        {
          q: "Thuộc tính nào thường được kế thừa từ phần tử cha?",
          options: ["<code>color</code>", "<code>margin</code>", "<code>padding</code>", "<code>border</code>"],
          answer: 0,
          explain: "Các thuộc tính về chữ như color, font-family, line-height được kế thừa. Margin, padding, border thì không."
        }
      ],
      log: "Mảnh 07: Khi hai tín hiệu cùng tới, trạm không chọn tín hiệu to hơn. Nó chọn tín hiệu có quyền ưu tiên cao hơn."
    },

    /* ============================ CHAPTER 8 ============================ */
    {
      id: 8,
      slug: "trang-web-hoan-chinh",
      title: "Trạm không gian cuối",
      subtitle: "Ghép selector thành một trang hoàn chỉnh",
      orbit: "Quỹ đạo 08",
      accent: "#fb7185",
      accent2: "#e11d48",
      duration: "15 phút",
      skills: ["Tổ chức selector", "Scope theo khu vực", "Checklist thực chiến"],
      intro:
        "Bạn đã học đủ ngôn ngữ để ra lệnh cho từng linh kiện. Giờ là lúc ghép tất cả thành một trạm không gian hoạt động: từ header, hero, lưới thẻ cho đến footer. Trạm cuối không dạy thêm cú pháp mới — nó dạy bạn <strong>suy nghĩ như một kiến trúc sư giao diện</strong>.",
      sections: [
        "<h2><span class='h-num'>01</span>Từ lẻ tẻ đến hệ thống</h2>",
        "<p>Một trang thật có hàng trăm phần tử. Nếu mỗi rule đều dùng selector “bắt cả thế giới”, style sẽ chồng chéo. Ba thói quen giúp bạn kiểm soát:</p>",
        "<ol><li><strong>Đặt tên class theo vai trò:</strong> <code>.site-header</code>, <code>.hero-title</code>, <code>.card</code> — đọc tên là hiểu khu vực.</li>" +
          "<li><strong>Giữ specificity thấp:</strong> ưu tiên một class, thêm scope cha khi cần, tránh id và <code>!important</code>.</li>" +
          "<li><strong>Đi từ khối lớn vào chi tiết:</strong> viết style cho khu vực trước, rồi mới tới phần tử con.</li></ol>",
        "<h2><span class='h-num'>02</span>Selector theo khu vực</h2>",
        "<p>Đây là bộ khung HTML của trang đích — một landing page cho chuyến bay Nova-07:</p>",
        codeCard(
          "html",
          "index.html",
          '<header class="site-header">\n  <div class="logo">NOVA ORBIT</div>\n  <nav class="nav">\n    <a class="nav-link active" href="#">Trạm</a>\n    <a class="nav-link" href="#">Hành trình</a>\n  </nav>\n</header>\n\n<section class="hero">\n  <h1 class="hero-title">Bay tới <span>vành đai Sao Thổ</span></h1>\n  <a class="btn btn-primary" href="#">Đặt chỗ</a>\n</section>\n\n<section class="cards">\n  <article class="card">…</article>\n  <article class="card featured">…</article>\n</section>'
        ),
        codeCard(
          "css",
          "index.css",
          "/* 1. Khu vực lớn */\n.site-header { background: #0b1020; }\n\n/* 2. Thành phần bên trong, scope theo cha */\n.site-header .nav-link:hover { color: #6ee7ff; }\n\n/* 3. Chi tiết đặc biệt */\n.cards > .card:first-child { border-color: #6ee7ff; }\n.card.featured { box-shadow: 0 0 40px rgba(167, 139, 250, 0.25); }"
        ),
        co(
          "tip",
          "Đọc selector như một địa chỉ",
          "<code>.site-header .nav-link:hover</code> đọc là: “liên kết điều hướng, nằm trong header, ở trạng thái rê chuột”. Càng đọc rõ, càng ít viết sai. Đừng viết selector dài hơn mức bạn có thể giải thích."
        ),
        "<h2><span class='h-num'>03</span>Checklist trước khi bấm nút</h2>",
        "<ul><li>Selector có đang nhắm <strong>đúng</strong> phần tử không? (thử trong DevTools hoặc playground)</li>" +
          "<li>Có phần tử nào bị ảnh hưởng ngoài ý muốn không? (kiểm tra bằng <code>*</code> highlight nếu cần)</li>" +
          "<li>Độ ưu tiên có thấp nhất có thể không? (một class > ba class > id > <code>!important</code>)</li>" +
          "<li>Khi thêm phần tử mới, selector còn đúng không? (đừng phụ thuộc quá chặt vào vị trí)</li></ul>",
        "<h2><span class='h-num'>04</span>Nhiệm vụ cuối đang chờ</h2>",
        "<p>Trong nhiệm vụ cuối, bạn sẽ nhận một trang web với HTML và layout có sẵn nhưng giao diện xám xịt. Nhiệm vụ của bạn: viết CSS — chỉ phần selector và declaration — để thắp sáng từng khu vực. Hệ thống sẽ chấm từng yêu cầu theo thời gian thực.</p>",
        "<div class='glow-card feature-card' style='border-color:rgba(244,114,182,.28);margin-top:24px'>" +
          "<span class='chip danger' style='margin-bottom:14px'>NHIỆM VỤ 08</span>" +
          "<h3 style='font-size:22px;margin-bottom:10px'>Khởi động Trạm Nova</h3>" +
          "<p style='max-width:560px;margin-bottom:18px'>11 yêu cầu thực chiến: từ màu chữ toàn trang, trạng thái hover của menu, đến thẻ card nổi bật và footer. Mở khoá sau khi hoàn thành 8 trạm.</p>" +
          "<a class='btn btn-primary' href='mission.html'>Mở nhiệm vụ cuối" +
          "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8'><path d='M5 12h14M13 6l6 6-6 6' stroke-linecap='round' stroke-linejoin='round'/></svg>" +
          "</a></div>",
        co(
          "note",
          "Bạn không cần chờ hoàn hảo",
          "Nhiệm vụ cho phép chạy thử liên tục, gợi ý từng bước và lưu tiến độ. Cứ viết, hỏng, sửa — đó chính là cách lập trình viên thật làm việc."
        )
      ].join(""),
      labs: [
        {
          id: "8a",
          title: "Các nút phụ",
          prompt: "Chọn <strong>các nút không phải nút chính</strong> (không có class <code>btn-primary</code>).",
          html:
            '<div class="actions">\n' +
            '  <button class="btn btn-primary">Đặt chỗ</button>\n' +
            '  <button class="btn">Xem lịch trình</button>\n' +
            '  <button class="btn">Liên hệ</button>\n' +
            "</div>",
          solution: ".btn:not(.btn-primary)",
          hint: "Kết hợp <code>.btn</code> với <code>:not(.btn-primary)</code>.",
          explanation: "Hai nút phụ được chọn, nút chính bị loại trừ. Đây là mẫu rất hay dùng cho hệ thống nút."
        },
        {
          id: "8b",
          title: "Mọi card trừ card đầu",
          prompt: "Trong lưới <code>.cards</code>, chọn <strong>tất cả card trừ card đầu tiên</strong>.",
          html:
            '<section class="cards">\n' +
            '  <article class="card">Card 1</article>\n' +
            '  <article class="card">Card 2</article>\n' +
            '  <article class="card">Card 3</article>\n' +
            "</section>",
          solution: ".cards .card:not(:first-child)",
          hint: "Dùng <code>.cards .card:not(:first-child)</code>. Kết hợp descendant, class và phủ định vị trí.",
          explanation: "Selector ghép ba ý: nằm trong lưới, là card, và không phải con đầu tiên. Đúng tinh thần “từ khối lớn vào chi tiết”."
        }
      ],
      quiz: [
        {
          q: "Thói quen nào giúp CSS của một trang dễ bảo trì nhất?",
          options: [
            "Dùng class rõ nghĩa và giữ specificity thấp",
            "Dùng ID cho mọi phần tử",
            "Thêm !important vào mọi rule",
            "Viết selector càng dài càng tốt"
          ],
          answer: 0,
          explain: "Class rõ nghĩa + specificity thấp giúp ghi đè dễ dàng và ít tác dụng phụ. ID, !important, selector quá dài đều làm CSS khó kiểm soát."
        },
        {
          q: "Selector nào chọn card đầu tiên trong lưới <code>.cards</code>?",
          options: [
            "<code>.cards .card:first-child</code>",
            "<code>.cards .card + .card</code>",
            "<code>.cards .card:last-child</code>",
            "<code>.card:first-card</code>"
          ],
          answer: 0,
          explain: "<code>:first-child</code> hoạt động trên vị trí con. <code>:last-child</code> chọn card cuối; <code>:first-card</code> không tồn tại."
        },
        {
          q: "Muốn chọn nút không có class primary, selector nào phù hợp?",
          options: [
            "<code>.btn:not(.btn-primary)</code>",
            "<code>.btn.primary</code>",
            "<code>.btn-primary + .btn</code>",
            "<code>.btn[primary=\"false\"]</code>"
          ],
          answer: 0,
          explain: "<code>:not()</code> loại trừ chính xác. Các lựa chọn còn lại không diễn đạt được “không có class này”."
        },
        {
          q: "Điều gì giúp một selector dễ đọc và ít tác dụng phụ?",
          options: [
            "Phạm vi vừa đủ và đọc được thành một câu",
            "Càng nhiều ID càng tốt",
            "Dùng toàn bộ <code>*</code>",
            "Luôn thêm <code>!important</code> để chắc chắn"
          ],
          answer: 0,
          explain: "Selector tốt là selector giải thích được bằng lời và chỉ chạm đúng vùng cần thiết. Đó là mục tiêu cuối cùng của khóa học."
        }
      ],
      log: "Mảnh 08: Bạn không chỉ học cách chọn phần tử. Bạn đã học cách dựng nên cả một bầu trời."
    }
  ];

  /* --------------------------------------------------------------------- */
  var CHAPTERS_BY_ID = {};
  CHAPTERS.forEach(function (c) { CHAPTERS_BY_ID[c.id] = c; });

  var mission = {
    title: "Khởi động Trạm Nova",
    file: "nova/index.css",
    starter:
      "/* Nhiệm vụ: làm sống lại giao diện Trạm Nova.\n" +
      "   Viết CSS theo từng yêu cầu bên dưới.\n" +
      "   Selector đúng + thuộc tính bắt buộc = qua bài. */\n\n" +
      "/* 01 — Màu chữ toàn trang */\n\n\n" +
      "/* 02 — Nền thanh header */\n\n\n" +
      "/* 03 — Mục menu đang hoạt động */\n\n\n" +
      "/* 04 — Menu khi rê chuột */\n\n\n" +
      "/* 05 — Hai từ nhấn trong tiêu đề hero */\n\n\n" +
      "/* 06 — Nút chính */\n\n\n" +
      "/* 07 — Nút phụ khi rê chuột */\n\n\n" +
      "/* 08 — Card đầu tiên trong lưới */\n\n\n" +
      "/* 09 — Card nổi bật */\n\n\n" +
      "/* 10 — Nhãn nhỏ trên card */\n\n\n" +
      "/* 11 — Liên kết ở footer */\n",
    css:
      "/* Layout và typography nền — phần này đã có sẵn, bạn chỉ viết CSS cho các yêu cầu. */\n" +
      "*{box-sizing:border-box}\n" +
      "html,body{margin:0}\n" +
      "body{background:#080d1c;color:#aab4d0;font-family:system-ui,'Segoe UI',sans-serif;line-height:1.6}\n" +
      "a{text-decoration:none;color:inherit}\n" +
      ".site-header{display:flex;align-items:center;justify-content:space-between;padding:20px 28px;border-bottom:1px solid #202a46;background:#0d1224}\n" +
      ".logo{font-family:ui-sans-serif,system-ui;font-weight:800;letter-spacing:.14em;font-size:15px;color:#eef2ff}\n" +
      ".logo span{color:#6ee7ff}\n" +
      ".nav{display:flex;gap:20px}\n" +
      ".nav-link{font-size:12.5px;color:#7c87a6}\n" +
      ".nav-link.active{color:#c9d3ef}\n" +
      ".hero{padding:68px 28px 52px;text-align:center;background:radial-gradient(ellipse 60% 80% at 50% 0%,rgba(82,60,180,.22),transparent 70%)}\n" +
      ".eyebrow{font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.22em;color:#8b79d9;margin:0 0 14px}\n" +
      ".hero-title{font-size:44px;line-height:1.08;letter-spacing:-.035em;margin:0 0 14px;color:#eef2ff}\n" +
      ".hero-sub{max-width:480px;margin:0 auto 26px;font-size:13px;color:#8d99bb;line-height:1.75}\n" +
      ".hero-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}\n" +
      ".btn{display:inline-block;padding:12px 22px;border-radius:999px;border:1px solid #33405f;font-size:12.5px;font-weight:600;color:#dfe6ff;background:transparent}\n" +
      ".btn-primary{background:#28304d;border-color:#28304d;color:#dfe6ff}\n" +
      ".cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:0 28px 48px}\n" +
      ".card{padding:20px;border:1px solid #1d2742;border-radius:14px;background:#0e1428}\n" +
      ".tag{display:inline-block;font-family:ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#6b7797;margin-bottom:10px}\n" +
      ".card h2{font-size:15px;margin:0 0 7px;color:#e7edff;letter-spacing:-.01em}\n" +
      ".card p{margin:0;font-size:11px;color:#7e8aaa;line-height:1.7}\n" +
      ".featured{border-color:#1d2742}\n" +
      ".site-footer{padding:26px;border-top:1px solid #202a46;text-align:center;font-size:10.5px;color:#68738f;background:#0a0f22}\n" +
      ".site-footer a{color:#68738f}\n" +
      "@media(max-width:640px){.cards{grid-template-columns:1fr}.hero-title{font-size:34px}.site-header{padding:16px 18px}.nav{gap:12px}}",
    html:
      '<header class="site-header">\n' +
      '  <div class="logo">NOVA<span>ORBIT</span></div>\n' +
      '  <nav class="nav">\n' +
      '    <a href="#" class="nav-link active">Trạm</a>\n' +
      '    <a href="#" class="nav-link">Hành trình</a>\n' +
      '    <a href="#" class="nav-link">Phi hành đoàn</a>\n' +
      "  </nav>\n" +
      "</header>\n\n" +
      '<section class="hero">\n' +
      '  <p class="eyebrow">SỨ MỆNH NOVA-07</p>\n' +
      '  <h1 class="hero-title">Bay tới <span>vành đai Sao Thổ</span></h1>\n' +
      '  <p class="hero-sub">Ghế của bạn trên chuyến tàu liên hành tinh đầu tiên đã sẵn sàng. Khởi hành lúc 21:00, cửa số 8.</p>\n' +
      '  <div class="hero-actions">\n' +
      '    <a href="#" class="btn btn-primary">Đặt chỗ</a>\n' +
      '    <a href="#" class="btn btn-ghost">Xem lịch trình</a>\n' +
      "  </div>\n" +
      "</section>\n\n" +
      '<section class="cards">\n' +
      '  <article class="card">\n' +
      '    <span class="tag">Khoang</span>\n' +
      "    <h2>Suite quỹ đạo</h2>\n" +
      "    <p>Cửa sổ panorama nhìn thẳng ra vành đai băng.</p>\n" +
      "  </article>\n" +
      '  <article class="card featured">\n' +
      '    <span class="tag">Nổi bật</span>\n' +
      "    <h2>Đài quan sát</h2>\n" +
      "    <p>Kính viễn vọng 4K, mở cửa 24/7 cho phi hành đoàn.</p>\n" +
      "  </article>\n" +
      '  <article class="card">\n' +
      '    <span class="tag">Ẩm thực</span>\n' +
      "    <h2>Quán Zero-G</h2>\n" +
      "    <p>Thực đơn thực vật, phục vụ trong môi trường không trọng lực.</p>\n" +
      "  </article>\n" +
      "</section>\n\n" +
      '<footer class="site-footer">\n' +
      '  <p>© 2077 NOVA ORBIT · <a href="#">Điều khoản</a> · <a href="#">Liên hệ</a></p>\n' +
      "</footer>",
    tasks: [
      {
        id: "t1",
        title: "Đổi màu chữ toàn trang",
        hint: "Dùng selector <code>body</code> và thuộc tính <code>color</code>. Thử <code>#dbe6ff</code> hoặc <code>#e8eeff</code> để chữ sáng và dễ đọc.",
        check: { selector: /(^|,|\s)body(\s|,|\.|\{|:|$)/, props: ["color"], needMatch: true }
      },
      {
        id: "t2",
        title: "Tô nền thanh điều hướng",
        hint: "Nhắm <code>.site-header</code> (hoặc <code>header</code>) và đặt <code>background</code>. Thử một gradient tối như <code>linear-gradient(90deg,#0f1730,#101a38)</code>.",
        check: { selector: /\.site-header|(^|,|\s)header(\s|,|\.|\{|$)/, props: ["background", "background-color"], needMatch: true }
      },
      {
        id: "t3",
        title: "Làm nổi mục menu đang hoạt động",
        hint: "Selector <code>.nav-link.active</code> có specificity cao hơn <code>.nav-link</code>. Đổi <code>color</code> sang <code>#6ee7ff</code>.",
        check: { selector: /\.nav-link\.active/, props: ["color"], needMatch: true }
      },
      {
        id: "t4",
        title: "Hiệu ứng rê chuột cho menu",
        hint: "Dùng <code>.nav-link:hover</code> và đổi <code>color</code>. Pseudo-class hover không cần phải khớp phần tử ngay lúc chấm.",
        check: { selector: /\.nav-link:hover/, props: ["color"], needMatch: false }
      },
      {
        id: "t5",
        title: "Tô sáng hai từ trong tiêu đề hero",
        hint: "Chọn <code>span</code> nằm trong <code>.hero-title</code>: <code>.hero-title span { color: … }</code>. Thử <code>#6ee7ff</code> hoặc gradient chữ nếu muốn nâng cao.",
        check: { selector: /\.hero-title\s+(>?\s*)span|\.hero-title\s*>\s*span/, props: ["color"], needMatch: true }
      },
      {
        id: "t6",
        title: "Làm nút chính nổi bật",
        hint: "Nhắm <code>.btn-primary</code> và đặt <code>background</code>. Có thể dùng gradient: <code>linear-gradient(100deg,#6ee7ff,#a78bfa)</code>, kèm <code>color:#05060f</code> nếu cần.",
        check: { selector: /\.btn-primary/, props: ["background", "background-color"], needMatch: true }
      },
      {
        id: "t7",
        title: "Nút phụ đổi trạng thái khi hover",
        hint: "Dùng <code>.btn-ghost:hover</code> để đổi <code>border-color</code> hoặc <code>background</code>. Một chút phản hồi khi rê chuột luôn đáng giá.",
        check: { selector: /\.btn-ghost:hover/, props: ["border-color", "background", "background-color", "color"], needMatch: false }
      },
      {
        id: "t8",
        title: "Đánh dấu card đầu tiên",
        hint: "Chọn card đầu tiên trong lưới: <code>.cards .card:first-child</code>. Đổi <code>border-color</code> sang <code>#6ee7ff</code>.",
        check: { selector: /\.cards\s+\.card:first-child|\.card:first-child|\.card:nth-child\(1\)/, props: ["border-color", "border", "background", "background-color"], needMatch: true }
      },
      {
        id: "t9",
        title: "Tạo điểm nhấn cho card nổi bật",
        hint: "Nhắm <code>.card.featured</code> (hoặc <code>.featured</code>) và đặt <code>background</code>, <code>box-shadow</code> hoặc <code>transform</code>.",
        check: { selector: /\.card\.featured|\.featured/, props: ["background", "background-color", "box-shadow", "transform", "border-color"], needMatch: true }
      },
      {
        id: "t10",
        title: "Chuẩn hoá nhãn nhỏ trên card",
        hint: "Selector <code>.tag</code> + <code>text-transform: uppercase</code>. Giá trị bắt buộc là <code>uppercase</code> — đây là bài kiểm tra thuộc tính, không chỉ selector.",
        check: { selector: /\.tag(\s|,|\{|:|$)/, props: ["text-transform"], value: /uppercase/i, needMatch: true }
      },
      {
        id: "t11",
        title: "Liên kết footer hoà vào nền",
        hint: "Chọn <code>a</code> bên trong <code>.site-footer</code>: <code>.site-footer a { color: … }</code>. Hãy chọn màu đọc được, ví dụ <code>#8ea0c4</code>.",
        check: { selector: /\.site-footer\s+a|footer\s+a/, props: ["color"], needMatch: true }
      }
    ]
  };

  /* --------------------------------------------------------------------- */
  var REFS = [
    {
      group: "Cơ bản",
      id: "basic",
      items: [
        { syntax: "h1", name: "Type", desc: "Chọn mọi thẻ <b>h1</b> trên trang." },
        { syntax: ".card", name: "Class", desc: "Chọn mọi phần tử có class <b>card</b>." },
        { syntax: "#earth", name: "ID", desc: "Chọn phần tử duy nhất có id <b>earth</b>." },
        { syntax: "*", name: "Universal", desc: "Chọn mọi phần tử. Thường dùng cho reset." },
        { syntax: "p.note", name: "Thẻ + class", desc: "Chỉ chọn thẻ <b>p</b> có class <b>note</b>." },
        { syntax: ".card.active", name: "Hai class", desc: "Phần tử phải có đồng thời cả hai class." },
        { syntax: "h1, h2, h3", name: "Nhóm", desc: "Nhóm nhiều selector, tất cả đều nhận style." }
      ]
    },
    {
      group: "Tổ hợp",
      id: "combinators",
      items: [
        { syntax: "nav a", name: "Descendant", desc: "Mọi <b>a</b> nằm bên trong <b>nav</b>, ở bất kỳ độ sâu." },
        { syntax: "nav > a", name: "Child", desc: "Chỉ <b>a</b> là con trực tiếp của <b>nav</b>." },
        { syntax: "h2 + p", name: "Adjacent sibling", desc: "<b>p</b> đứng ngay sau <b>h2</b>, cùng cấp." },
        { syntax: "h2 ~ p", name: "General sibling", desc: "Mọi <b>p</b> phía sau <b>h2</b>, cùng cấp." }
      ]
    },
    {
      group: "Thuộc tính",
      id: "attributes",
      items: [
        { syntax: "[disabled]", name: "Có thuộc tính", desc: "Phần tử có thuộc tính <b>disabled</b>, bất kể giá trị." },
        { syntax: "[type=\"checkbox\"]", name: "Khớp chính xác", desc: "Thuộc tính type có giá trị đúng bằng checkbox." },
        { syntax: "[href^=\"https\"]", name: "Bắt đầu bằng", desc: "Giá trị bắt đầu bằng chuỗi https." },
        { syntax: "[href$=\".pdf\"]", name: "Kết thúc bằng", desc: "Giá trị kết thúc bằng .pdf." },
        { syntax: "[href*=\"nasa\"]", name: "Chứa chuỗi", desc: "Giá trị có chứa chuỗi nasa ở bất kỳ đâu." },
        { syntax: "[class~=\"card\"]", name: "Chứa từ", desc: "Class có chứa từ nguyên vẹn card (tương đương .card)." },
        { syntax: "[lang|=\"vi\"]", name: "Tiền tố gạch nối", desc: "Giá trị bằng vi hoặc bắt đầu bằng vi-." }
      ]
    },
    {
      group: "Pseudo-class",
      id: "pseudo-class",
      items: [
        { syntax: ":hover", name: "Hover", desc: "Khi rê chuột lên phần tử." },
        { syntax: ":focus", name: "Focus", desc: "Khi phần tử được chọn bằng click hoặc bàn phím." },
        { syntax: ":focus-visible", name: "Focus visible", desc: "Focus chủ yếu qua bàn phím — tốt cho accessibility." },
        { syntax: ":active", name: "Active", desc: "Khi đang nhấn giữ phần tử." },
        { syntax: ":first-child", name: "Con đầu", desc: "Phần tử là con đầu tiên của cha." },
        { syntax: ":last-child", name: "Con cuối", desc: "Phần tử là con cuối cùng của cha." },
        { syntax: ":nth-child(2n)", name: "Vị trí chẵn", desc: "Con ở vị trí 2, 4, 6… Đếm từ 1." },
        { syntax: ":nth-child(odd)", name: "Vị trí lẻ", desc: "Con ở vị trí 1, 3, 5…" },
        { syntax: ":first-of-type", name: "Đầu theo loại", desc: "Phần tử đầu tiên thuộc loại của nó trong cha." },
        { syntax: ":not(.active)", name: "Phủ định", desc: "Phần tử không khớp selector bên trong." },
        { syntax: ":is(h1, h2)", name: "Khớp một trong", desc: "Nhóm selector, lấy specificity cao nhất bên trong." },
        { syntax: ":where(h1, h2)", name: "Where", desc: "Như :is() nhưng specificity bằng 0 — dễ ghi đè." },
        { syntax: ":has(> img)", name: "Có con", desc: "Phần tử chứa con khớp điều kiện. Hỗ trợ hiện đại." },
        { syntax: ":checked", name: "Được chọn", desc: "Ô checkbox / radio đang được chọn." },
        { syntax: ":disabled", name: "Vô hiệu", desc: "Phần tử đang bị vô hiệu hoá." },
        { syntax: ":root", name: "Gốc", desc: "Phần tử gốc (html). Thường khai báo biến CSS." }
      ]
    },
    {
      group: "Pseudo-element",
      id: "pseudo-element",
      items: [
        { syntax: "::before", name: "Trước nội dung", desc: "Nội dung ảo chèn trước. Bắt buộc có content." },
        { syntax: "::after", name: "Sau nội dung", desc: "Nội dung ảo chèn sau. Bắt buộc có content." },
        { syntax: "::first-letter", name: "Chữ đầu", desc: "Chữ cái đầu tiên của khối văn bản." },
        { syntax: "::first-line", name: "Dòng đầu", desc: "Dòng đầu tiên của khối văn bản." },
        { syntax: "::selection", name: "Bôi đen", desc: "Vùng văn bản người dùng đang bôi đen." },
        { syntax: "::placeholder", name: "Gợi ý ô nhập", desc: "Chữ placeholder trong input/textarea." },
        { syntax: "::marker", name: "Dấu đầu dòng", desc: "Dấu đầu dòng của mục danh sách." }
      ]
    },
    {
      group: "Độ ưu tiên",
      id: "specificity",
      items: [
        { syntax: "p", name: "Element", desc: "Specificity (0,0,1)." },
        { syntax: ".card", name: "Class", desc: "Specificity (0,1,0)." },
        { syntax: "#hero", name: "ID", desc: "Specificity (1,0,0)." },
        { syntax: "style=\"…\"", name: "Inline", desc: "Mạnh hơn selector thường, yếu hơn !important." },
        { syntax: "!important", name: "Cứu hộ", desc: "Thắng mọi declaration thường. Dùng cực kỳ tiết chế." }
      ]
    }
  ];

  window.CS_DATA = {
    chapters: CHAPTERS,
    byId: CHAPTERS_BY_ID,
    mission: mission,
    refs: REFS
  };
})();
