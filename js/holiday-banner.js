(function () {
  // Holiday closure notice. Hides itself automatically after Jan 1, 2027.
  var HIDE_AFTER = new Date(2027, 0, 2, 0, 0, 0); // Jan 2, 2027 local time
  var KEY = "holidayBanner2026Closed";
  if (new Date() >= HIDE_AFTER) return;
  if (document.querySelector(".holiday-banner")) return;
  try {
    if (sessionStorage.getItem(KEY) === "1") return;
  } catch (e) {}

  var style = document.createElement("style");
  style.textContent =
    ".holiday-banner{background:linear-gradient(90deg,#0f5132,#b3121f 50%,#0f5132);color:#fff;border-bottom:2px solid #ffd966;position:relative;z-index:1000}" +
    ".holiday-banner__inner{max-width:1100px;margin:0 auto;padding:.8rem 3rem .8rem 1.25rem;text-align:center;line-height:1.45}" +
    ".holiday-banner__title{margin:0 0 .25rem;font-weight:800;font-size:1.1rem;letter-spacing:.01em}" +
    ".holiday-banner__text{margin:0 0 .35rem;font-size:.95rem}" +
    ".holiday-banner__dates{margin:0;font-weight:700;font-size:.95rem;color:#ffe9a8}" +
    ".holiday-banner__close{position:absolute;top:.4rem;right:.6rem;width:2rem;height:2rem;border:0;border-radius:50%;background:rgba(0,0,0,.3);color:#fff;font-size:1.3rem;line-height:1;cursor:pointer}" +
    ".holiday-banner__close:hover,.holiday-banner__close:focus-visible{background:rgba(0,0,0,.55)}";
  document.head.appendChild(style);

  var bar = document.createElement("div");
  bar.className = "holiday-banner";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Holiday closure notice");
  bar.innerHTML =
    '<div class="holiday-banner__inner">' +
    '<p class="holiday-banner__title">🎄 Merry Christmas &amp; Happy New Year from all of us at 911 Towing &amp; Repair! 🎄</p>' +
    '<p class="holiday-banner__text">So our team can spend the holidays with their families, our <strong>Auto Repair shop and administrative offices will be closed</strong> on:</p>' +
    '<p class="holiday-banner__dates">Thursday &amp; Friday, December 24 &amp; 25 &nbsp;•&nbsp; Thursday &amp; Friday, December 31 &amp; January 1</p>' +
    '<p class="holiday-banner__text" style="margin:.35rem 0 0"><strong>Emergency-only roadside assistance will still be available.</strong></p>' +
    '<p class="holiday-banner__text" style="margin:.35rem 0 0">Thank you for your business and understanding. We wish you and your family a safe and happy holiday season!</p>' +
    "</div>" +
    '<button type="button" class="holiday-banner__close" aria-label="Dismiss holiday notice">&times;</button>';

  bar.querySelector(".holiday-banner__close").addEventListener("click", function () {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch (e) {}
    bar.remove();
  });

  document.body.insertBefore(bar, document.body.firstChild);
})();
