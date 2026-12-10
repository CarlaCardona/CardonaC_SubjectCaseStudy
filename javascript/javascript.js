// gooey text from Motion Bench · https://motion-bench.vercel.app · MIT


var slider = document.getElementById('goo-level');
var readout = document.getElementById('goo-value');
var wrap = document.querySelector('.goo-wrap');
var text = document.querySelector('.goo-text');
var blur = document.querySelector('#goo feGaussianBlur');
var matrix = document.querySelector('#goo feColorMatrix');


var FILTER_REF = 'url("' + location.href.split('#')[0] + '#goo")';

function setGoo(level) {
  var scale = parseFloat(getComputedStyle(text).fontSize) / 50;
  var sd = level * scale;


  var k = 20;
  var threshold = Math.max(0.2, 0.45 - 0.02 * level);

  blur.setAttribute('stdDeviation', sd.toFixed(1));
  matrix.setAttribute('values',
    '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ' + k + ' ' + (-(k * threshold)).toFixed(1));
  readout.textContent = level;


  wrap.style.filter = 'none';
  void wrap.offsetWidth;
  wrap.style.filter = FILTER_REF;
}

function update() { setGoo(parseFloat(slider.value)); }

slider.addEventListener('input', update);
window.addEventListener('resize', update); 
window.addEventListener('load', update);
update();

// nav

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});