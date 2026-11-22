document.querySelectorAll('pre').forEach(function (pre) {
  var b = document.createElement('button'); b.className = 'copy'; b.type = 'button'; b.textContent = window.UI_COPY;
  b.addEventListener('click', function () {
    var t = pre.querySelector('code').innerText;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () {
      b.textContent = window.UI_COPIED; setTimeout(function () { b.textContent = window.UI_COPY; }, 1500);
    }).catch(function () {});
  });
  pre.appendChild(b);
});
var menu = document.querySelector('.menu-btn');
if (menu) menu.addEventListener('click', function () { document.body.classList.toggle('open'); });
document.querySelectorAll('nav.toc a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('open'); }); });
var links = Array.prototype.slice.call(document.querySelectorAll('nav.toc a'));
var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
function mark() {
  var y = window.scrollY + 110, cur = -1;
  targets.forEach(function (t, i) { if (t && t.offsetTop <= y) cur = i; });
  links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
}
window.addEventListener('scroll', mark, { passive: true }); mark();
