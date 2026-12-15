(function () {
  var TAG = {
    study: { ja: "授業・実験", en: "Study" },
    talk: { ja: "発表", en: "Talks" },
    build: { ja: "道具づくり", en: "Building" },
    club: { ja: "課外活動", en: "Activities" }
  };
  var DOW_JA = ["日", "月", "火", "水", "木", "金", "土"];
  var DOW_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bi(ja, en) { return '<span lang="ja">' + ja + '</span><span lang="en">' + en + "</span>"; }
  function parse(d) { var p = d.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function key(dt) { return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
  function level(h) { return h <= 0 ? 0 : h < 1 ? 1 : h < 2 ? 2 : h < 4 ? 3 : 4; }
  function fmtDate(d) {
    var dt = parse(d);
    return bi(dt.getFullYear() + "年" + (dt.getMonth() + 1) + "月" + dt.getDate() + "日（" + DOW_JA[dt.getDay()] + "）", DOW_EN[dt.getDay()] + ", " + MON_EN[dt.getMonth()] + " " + dt.getDate() + ", " + dt.getFullYear());
  }
  function shortDate(d) { var dt = parse(d); return bi((dt.getMonth() + 1) + "月" + dt.getDate() + "日（" + DOW_JA[dt.getDay()] + "）", DOW_EN[dt.getDay()] + ", " + MON_EN[dt.getMonth()] + " " + dt.getDate()); }
  function chips(t) { return (t || []).map(function (x) { return TAG[x] ? '<span class="tag">' + bi(TAG[x].ja, TAG[x].en) + "</span>" : ""; }).join(""); }
  function hrs(h) { return h > 0 ? h.toFixed(1) + "h" : "—"; }

  fetch("assets/activity.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (data) {
    var days = data.days, keys = Object.keys(days).sort();
    var total = 0, active = 0, prompts = 0, best = 0, run = 0;
    function has(r) { return r && (r.h > 0 || r.n); }
    var measured = 0;
    keys.forEach(function (k) { var r = days[k]; total += r.h; prompts += r.p; if (!r.e) measured += r.h; if (has(r)) active++; });
    for (var t = parse(data.notes_since || data.since); key(t) <= data.until; t.setDate(t.getDate() + 1)) {
      if (has(days[key(t)])) { run++; if (run > best) best = run; } else run = 0;
    }
    var stats = document.getElementById("log-stats");
    if (stats) [
      [Math.round(total) + "<small>h</small>", bi("AI と作業した時間（うち実測 " + Math.round(measured) + "h）", "Hours with AI (" + Math.round(measured) + "h measured)")],
      [active + "<small>" + bi("日", "days") + "</small>", bi("記録のある日", "Days on record")],
      [prompts.toLocaleString() + "<small>" + bi("回", "") + "</small>", bi("Claude に指示した回数", "Instructions to Claude")],
      [best + "<small>" + bi("日", "days") + "</small>", bi("いちばん長く続いた日数", "Longest streak")]
    ].forEach(function (s) { stats.appendChild(el("div", "stat", "<b>" + s[0] + "</b>" + s[1])); });

    // GitHub と同じく、最後の日を含む週から52週さかのぼる（日曜はじまり）
    var end = parse(data.until);
    var start = new Date(end); start.setDate(start.getDate() - end.getDay() - 52 * 7);
    /* 記録の無い週を並べると「何もしていない半年」に見えるので、最初の記録の週から描く（2026-12-15 レビュー） */
    var first = parse(keys[0]); first.setDate(first.getDate() - first.getDay()); if (first > start) start = first;
    var yearH = 0, yearM = 0;
    keys.forEach(function (k) { if (k >= key(start)) { yearH += days[k].h; if (!days[k].e) yearM += days[k].h; } });
    window.__activitySummary = { year: Math.round(yearH), days: active };
    var sd0 = parse(data.since);
    document.getElementById("gh-title").innerHTML = bi((sd0.getMonth() + 1) + "月" + sd0.getDate() + "日からの実測で <b>" + Math.round(yearM) + " 時間</b>、AI と作業しました（それより前の推定を足すと約 " + Math.round(yearH) + " 時間）", "<b>" + Math.round(yearM) + " hours</b> with AI, measured since " + MON_EN[sd0.getMonth()] + " " + sd0.getDate() + " (about " + Math.round(yearH) + " h with earlier estimates)");
    var sd = parse(data.since);
    document.getElementById("gh-since").innerHTML = bi((sd.getMonth() + 1) + "月" + sd.getDate() + "日からは実測。それより前は日記をもとにした推定です", "Measured since " + MON_EN[sd.getMonth()] + " " + sd.getDate() + "; earlier days are estimates from my notes");

    var dows = document.getElementById("gh-dows");
    dows.appendChild(el("span"));
    ["", "月", "", "水", "", "金", ""].forEach(function (d, i) { dows.appendChild(el("span", "", d ? bi(d, ["", "Mon", "", "Wed", "", "Fri", ""][i]) : "")); });

    var cols = document.getElementById("gh-cols"), cells = {}, lastMonth = -1, selected = null;
    for (var w = new Date(start); w <= end; w.setDate(w.getDate() + 7)) {
      // 月の名前は、その月の最初の日を含む週の上に出す
      var label = "";
      for (var j = 0; j < 7; j++) { var dj = new Date(w); dj.setDate(dj.getDate() + j); if (dj.getDate() === 1 && dj <= end) { label = bi((dj.getMonth() + 1) + "月", MON_EN[dj.getMonth()]); } }
      if (w.getTime() === start.getTime() && !label) label = bi((w.getMonth() + 1) + "月", MON_EN[w.getMonth()]);
      cols.appendChild(el("span", "gh-mon", label));
      for (var i = 0; i < 7; i++) {
        var d = new Date(w); d.setDate(d.getDate() + i);
        var k = key(d), r = days[k];
        if (d > end) { cols.appendChild(el("span", "sq none")); continue; }
        var note = !!(r && r.n), pre = k < data.since && !note, h = r ? r.h : 0;
        var b = el("button", note && !(h > 0) ? "sq note" : "sq l" + level(h) + (pre ? " pre" : ""));
        b.type = "button"; b.dataset.day = k;
        b.title = pre ? k : (h > 0 ? (r.e ? "~" : "") + h.toFixed(1) + "h · " : "") + k;
        b.setAttribute("aria-label", k + " " + hrs(h));
        b.setAttribute("aria-pressed", "false");
        if (pre) b.disabled = true; else b.addEventListener("click", function () { show(this.dataset.day); });
        cols.appendChild(b); cells[k] = b;
      }
    }
    var sc = document.getElementById("gh-scroll"); sc.scrollLeft = sc.scrollWidth;

    var card = document.getElementById("day-card");
    function show(k) {
      if (selected && cells[selected]) cells[selected].setAttribute("aria-pressed", "false");
      selected = k; if (cells[k]) cells[k].setAttribute("aria-pressed", "true");
      var r = days[k] || { h: 0, p: 0, a: 0 };
      var html = '<div class="top"><span class="d">' + fmtDate(k) + '</span><span class="h">' + (r.h > 0 ? (r.e ? bi("約", "~") : "") + r.h.toFixed(1) + bi("時間", " h") : "") + "</span>" + (r.e ? '<span class="meta-line">' + bi("推定（日記から。平日は1時間・土日は30分で数えています）", "Estimate from my notes (1 h on weekdays, 30 min on weekends)") + "</span>" : "");
      if (r.t && r.t.length) html += '<span class="chips">' + chips(r.t) + "</span>";
      html += "</div>";
      if (r.ja && r.ja.length) {
        html += '<ul lang="ja">' + r.ja.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
        html += '<ul lang="en">' + r.en.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
      } else {
        html += '<p class="none">' + bi("この日は Claude との作業の記録がありません。", "No work with Claude was recorded on this day.") + "</p>";
      }
      var meta = [];
      if (r.p) meta.push(bi("Claude に指示 " + r.p + " 回", r.p + " instructions"));
      if (r.a) meta.push(bi("自動で動いた作業 " + r.a + " 回", r.a + " automated runs"));
      if (meta.length) html += '<p class="meta-line" style="margin:10px 0 0">' + meta.join(" ・ ") + "</p>";
      card.innerHTML = html;
    }
    var good = keys.filter(function (k) { return days[k].h > 0 && days[k].ja && days[k].ja.length; });
    /* 最初に出す日: 最近14日でいちばん長く作業した日（2026-12-15 レビュー「0.1時間の日が最初に出ると弱い」） */
    var recent14 = good.slice(-14), best = recent14.reduce(function (a, k) { return !a || days[k].h > days[a].h ? k : a; }, null);
    show(best || (good.length ? good[good.length - 1] : keys[keys.length - 1]));

    var recent = document.getElementById("recent");
    if (!recent) return;
    keys.filter(function (k) { return days[k].ja && days[k].ja.length; }).slice(-7).reverse().forEach(function (k) {
      var r = days[k];
      recent.appendChild(el("li", "", '<span class="when">' + shortDate(k) + '</span><span class="hrs">' + hrs(r.h) + "</span><span>" +
        '<span lang="ja">' + esc(r.ja.join("／")) + '</span><span lang="en">' + esc(r.en.join(" / ")) + "</span></span>"));
    });
  }).catch(function () {
    document.getElementById("log").style.display = "none";
  });
})();
