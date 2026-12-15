(function () {
  var root = document.documentElement;
  var listeners = [];

  /* 言語の切り替え（#en・保存した言語・ブラウザの言語の順で決める） */
  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
    try { localStorage.setItem("portfolio-lang", lang); } catch (e) {}
    listeners.forEach(function (f) { f(lang); });
  }
  function lang() { return root.getAttribute("data-lang") || "ja"; }
  var start = "ja", saved = null, hash = (location.hash || "").replace("#", "");
  try { saved = localStorage.getItem("portfolio-lang"); } catch (e) {}
  if (hash === "en" || hash === "ja") start = hash;
  else if (saved === "en" || saved === "ja") start = saved;
  else if (navigator.language && navigator.language.toLowerCase().indexOf("ja") !== 0) start = "en";
  setLang(start);
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });

  /* スクロールで下からふわっと出す */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("in"); });
  }

  /* メールのコピー */
  var copy = document.getElementById("copy-mail");
  if (copy) copy.addEventListener("click", function () {
    var mail = document.getElementById("mail");
    var done = function () { copy.querySelector('[lang="ja"]').textContent = "コピーしました"; copy.querySelector('[lang="en"]').textContent = "Copied"; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail.textContent).then(done, function () { window.getSelection().selectAllChildren(mail); });
    else window.getSelection().selectAllChildren(mail);
  });

  /* ターミナル（トップだけ） */
  var screen = document.getElementById("screen");
  if (!screen) return;
  var out = document.getElementById("term-out");
  var input = document.getElementById("term-in");

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function line(html, cls) { var p = document.createElement("p"); p.className = "ln" + (cls ? " " + cls : ""); p.innerHTML = html; out.appendChild(p); screen.scrollTop = screen.scrollHeight; return p; }
  function L(ja, en) { return lang() === "en" ? en : ja; }
  function link(href, text) { return '<a href="' + href + '">' + text + "</a>"; }

  var WORKS = [
    ["works/chip.html", "chip/", "試作チップの設計と測定", "Designing and testing a prototype chip"],
    ["works/e-nose.html", "e-nose/", "台湾 国際 PBL（AI で香りを分類）", "International PBL in Taiwan (classifying smells with AI)"],
    ["works/gpbl-korea.html", "gpbl-korea/", "韓国 gPBL（活性炭の蓄電デバイス）", "gPBL in Korea (activated-carbon energy storage)"],
    ["works/claude-code-skills.html", "claude-code-skills/", "公開中の Claude Code スキル集", "My open-source Claude Code skills"],
    ["works/desktop-calendar.html", "desktop-calendar/", "壁紙の上の Google カレンダー", "Google Calendar on my wallpaper"],
    ["works/q-trip.html", "q-trip/", "Q-Trip（4人チームの Web アプリ）", "Q-Trip (a web app by a team of 4)"],
    ["works/yunlin.html", "yunlin/", "台湾 半導体サマーキャンプ", "Semiconductor summer camp in Taiwan"]
  ];
  var CMDS = {
    help: function () {
      line(L("使えるコマンド:", "Commands:"), "dim");
      [["whoami", "私は誰か", "who I am"], ["goal", "目指していること", "my goal"], ["works", "作った物の一覧", "list of my works"],
       ["skills", "使っている技術", "tech I use"], ["log", "AI と作業した時間", "hours worked with AI"], ["contact", "連絡先", "how to reach me"],
       ["lang ja | lang en", "言語の切り替え", "switch language"], ["clear", "画面を消す", "clear the screen"]]
        .forEach(function (c) { line("  " + esc(c[0]).padEnd(20, " ") + '<span class="dim">' + L(c[1], c[2]) + "</span>"); });
    },
    whoami: function () {
      line(L("林 琥珀（Kohaku Hayashi）", "Kohaku Hayashi (林 琥珀)"));
      line(L("福岡工業大学 工学部 電子情報工学科 2年（2025年入学）", "2nd-year student, Electronics and Information Engineering, Fukuoka Institute of Technology"), "dim");
    },
    goal: function () { line(L("海外の人とも一緒に仕事ができる、半導体のエンジニアになること。", "To become a semiconductor engineer who can work with people from other countries.")); },
    works: function () {
      WORKS.forEach(function (w) { line(link(w[0], esc(w[1])) + " ".repeat(Math.max(1, 22 - w[1].length)) + '<span class="dim">' + L(w[2], w[3]) + "</span>"); });
      line(L("全部の一覧: ", "Everything: ") + link("works.html", "works.html"), "dim");
    },
    skills: function () {
      line(L("よく使う        ", "Often           ") + "Python, Claude Code");
      line(L("授業・チーム    ", "Class / team    ") + "C / C++ (DxLib), TypeScript (Next.js), Arduino, Raspberry Pi");
      line(L("半導体の実習    ", "Semiconductor   ") + "TCAD, KLayout");
    },
    log: function () {
      var s = window.__activitySummary;
      if (s) line(L("この1年で約 " + s.year + " 時間、AI と作業しました（記録のある日 " + s.days + " 日）。", "About " + s.year + " hours with AI in the last year (" + s.days + " days on record)."));
      line(L("草のカレンダー: ", "Calendar: ") + link("#log", "#log"), "dim");
    },
    contact: function () {
      line("mail    " + link("#contact", "khk589go@gmail.com"));
      line("github  " + link("https://github.com/kohaku-hys", "github.com/kohaku-hys"));
      line("zenn    " + link("https://zenn.dev/ai_daigakusei", "zenn.dev/ai_daigakusei"));
    },
    clear: function () { out.innerHTML = ""; }
  };
  function run(raw) {
    var cmd = raw.trim();
    line('<span class="ps">kohaku@fit:~$</span> ' + esc(cmd));
    if (!cmd) return;
    var parts = cmd.split(/\s+/), name = parts[0].toLowerCase();
    if (name === "lang" && (parts[1] === "ja" || parts[1] === "en")) { setLang(parts[1]); line(parts[1] === "en" ? "Switched to English." : "日本語にしました。", "dim"); return; }
    if (name === "ls") name = "works";
    if (name === "sudo") { line(L("sudo の許可は、本人が PC の前で出します。", "sudo needs my approval in front of my PC."), "dim"); return; }
    if (CMDS[name]) CMDS[name]();
    else line(L("command not found: " + esc(name) + "（help で一覧が出ます）", "command not found: " + esc(name) + " (type help)"), "dim");
  }

  /* 最初は help を打ち込んでコマンドの一覧を見せる（whoami と goal は左の文と同じなので 2026-12-15 にやめた）。動きを減らす設定なら一度に出す */
  var queue = ["help"];
  var typing = true;
  function typeNext() {
    if (!queue.length) { typing = false; line(L("help でコマンドの一覧が出ます。下のキーを押しても動きます。", "Type help, or press the keys below."), "dim"); screen.scrollTop = 0; return; }
    var cmd = queue.shift();
    if (reduce) { run(cmd); typeNext(); return; }
    var p = line('<span class="ps">kohaku@fit:~$</span> '), i = 0;
    (function step() {
      if (i <= cmd.length) { p.innerHTML = '<span class="ps">kohaku@fit:~$</span> ' + esc(cmd.slice(0, i)); i++; setTimeout(step, 90); }
      else { out.removeChild(p); run(cmd); setTimeout(typeNext, 650); }
    })();
  }
  setTimeout(typeNext, reduce ? 0 : 500);

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); if (typing) return; run(input.value); input.value = ""; }
  });
  screen.addEventListener("click", function (e) { if (e.target.tagName !== "A" && !window.getSelection().toString()) input.focus({ preventScroll: true }); });
  document.querySelectorAll("[data-cmd]").forEach(function (k) {
    k.addEventListener("click", function () {
      if (typing) return;
      k.classList.add("down"); setTimeout(function () { k.classList.remove("down"); }, 160);
      run(k.getAttribute("data-cmd"));
    });
  });
})();
