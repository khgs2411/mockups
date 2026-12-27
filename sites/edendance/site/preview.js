// Mockup only: Eden's built site is untouched; this adds the proposed pieces on top of it.
(() => {
  const live = "https://edendafnadance.info/";
  const go = (screen) => (parent !== window ? parent.postMessage({ go: screen }, "*") : location.assign("../index.html#" + screen));
  const ticket = (d, w, n, t, l) => `<article class="pv-t"><div class="pv-s"><b class="font-display">${d}</b><span>${w}</span></div><div class="pv-b"><h3>${n}</h3><div class="font-display" dir="ltr">${t}</div><p>${l}</p><button data-go="lessons">הרשמה</button></div></article>`;
  const day = (d, p, n, t) => `<div class="pv-d"><span><strong>${d}</strong> · ${p}<br><small>${n}</small></span><b class="font-display" dir="ltr">${t}</b></div>`;
  const empty = new URLSearchParams(location.search).has("empty");
  const block = () => {
    const s = document.createElement("section");
    s.id = "pv-booking";
    s.dir = "rtl";
    s.innerHTML = `<header><h2 class="font-display">שיעורים קרובים</h2><button class="pv-link" data-go="lessons">הצג הכל</button></header>` + (empty
      ? `<p class="pv-n">עוד אין שיעורים פתוחים להרשמה באתר.</p>`
      : ticket("30.12", "רביעי", "Hip-Hop שיעור פתוח", "18:30 – 19:30", "שינקין 17, תל אביב") +
        ticket("3.1", "ראשון", "סדנת Vogue New Way", "19:45 – 21:00", "BeStreet, גינצבורג 3, ראשל״צ") +
        `<header><h2 class="font-display">המערכת השבועית</h2></header>` +
        day("ראשון", "ראשון לציון", "סדנת Vogue New Way", "19:45") + day("רביעי", "תל אביב", "Hip-Hop", "18:30 · 19:30") + day("שישי", "רמת גן", "סדנת Vogue New Way", "13:00"));
    return s;
  };
  const apply = () => {
    for (const v of document.querySelectorAll("video, video source"))
      for (const a of ["src", "poster"]) {
        const x = v.getAttribute(a);
        if (x && x.includes("videos/") && !x.startsWith(live)) v.setAttribute(a, live + x.slice(x.indexOf("videos/")));
      }
    const lessons = document.getElementById("lessons");
    if (lessons && !document.getElementById("pv-booking")) lessons.after(block());
    const lang = document.querySelector('header .flex.items-center > button');
    if (lang && !document.getElementById("pv-account")) {
      const b = lang.cloneNode(false);
      b.id = "pv-account";
      b.setAttribute("aria-label", "Account");
      b.dataset.go = "auth";
      b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/></svg>';
      lang.before(b);
    }
    const nav = document.querySelector('aside[role="dialog"] nav');
    if (nav && !nav.querySelector("[data-go]") && nav.firstElementChild)
      for (const [screen, label] of [["lessons", "הרשמה לשיעורים"], ["pricing", "מחירון"], ["auth", "התחברות / הרשמה"], ["terms", "תנאי שימוש"], ["health", "הצהרת בריאות"]]) {
        const a = nav.firstElementChild.cloneNode(false);
        a.removeAttribute("href");
        a.style.cursor = "pointer";
        a.dataset.go = screen;
        a.textContent = label;
        nav.append(a);
      }
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go]");
    if (t) go(t.dataset.go);
  });
  new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "poster"] });
  const css = document.createElement("style");
  css.textContent = `#pv-booking{position:relative;padding:0 1.25rem 4rem}#pv-booking header{display:flex;justify-content:space-between;align-items:center;margin:1.5rem 0 1rem}#pv-booking h2{font-size:1.75rem;font-weight:700}#pv-booking p{color:var(--muted-foreground);font-size:.875rem}.pv-link{color:var(--accent-foreground);text-decoration:underline;cursor:pointer}.pv-t{display:flex;background:var(--card);border:1px solid var(--border);border-radius:.75rem;margin-bottom:.875rem}.pv-s{width:6rem;display:flex;flex-direction:column;justify-content:center;align-items:center;border-inline-end:1px dashed var(--border)}.pv-s b{font-size:1.7rem}.pv-s span{color:var(--accent-foreground);font-size:.8rem}.pv-b{padding:.875rem 1rem;flex:1}.pv-b h3{font-weight:700}.pv-b div{text-align:right}.pv-b button{margin-top:.6rem;padding:.45rem 1.2rem;border-radius:.375rem;border:1px solid var(--accent-foreground);color:var(--accent-foreground);font-weight:700;cursor:pointer}.pv-d{display:flex;justify-content:space-between;align-items:center;padding:.7rem 0;border-bottom:1px solid var(--border)}.pv-d small{color:var(--muted-foreground)}.pv-n{border:1px dashed var(--border);border-radius:.6rem;padding:1rem}`;
  document.head.append(css);
})();
