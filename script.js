'use strict';

///////////////////////////////////////
// Modal window
const $ = document;
const modal = $.querySelector('.modal');
const overlay = $.querySelector('.overlay');
const btnCloseModal = $.querySelector('.btn--close-modal');
const btnsOpenModal = $.querySelectorAll('.btn--show-modal');

const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < btnsOpenModal.length; i++)
  btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

$.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

const section1 = $.querySelector('#section--1');

const btnScrollTo = $.querySelector('.btn--scroll-to');

btnScrollTo.addEventListener('click', function () {
  const s1coords = section1.getBoundingClientRect();

  //old school way

  // window.scrollTo({
  //   left: s1coords.left + window.pageXOffset,
  //   top: s1coords.top + window.pageYOffset,
  //   behavior: 'smooth'
  // });

  //modern way

  section1.scrollIntoView({ behavior: 'smooth' });
});

$.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();

  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    $.querySelector(id).scrollIntoView({
      behavior: 'smooth',
    });
  }
});

const tabs = $.querySelectorAll('.operations__tab');
const tabsContainer = $.querySelector('.operations__tab-container');
const tabContent = $.querySelectorAll('.operations__content');

tabsContainer.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab');
  //guard clause
  if (!clicked) return;

  //remove active classes
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  tabContent.forEach(c => c.classList.remove('operations__content--active'));

  // active tab
  clicked.classList.add('operations__tab--active');

  //appear content
  $.querySelector(`.operations__content--${clicked.dataset.tab}`).classList.add(
    'operations__content--active'
  );
});

//menu fade animatoin

const nav = $.querySelector('.nav');

const handlerHover = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');

    siblings.forEach(el => {
      if (el !== link) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};

nav.addEventListener('mouseover', handlerHover.bind(0.5));

nav.addEventListener('mouseout', handlerHover.bind(1));

//sticky nav
// its not a good way becuase it fires all the time
//همه چی حتی یه تغییر کوچیکم سیو میکنه و نمایش میده و همش در حال اجرا شدنه

// const initialCoords = section1.getBoundingClientRect()

// window.addEventListener("scroll",function(){
//     if(window.scrollY > initialCoords.top) nav.classList.add("sticky")

//     else nav.classList.remove("sticky")

// })
const navHeight = nav.getBoundingClientRect().height;
const header = $.querySelector('.header');
const stickyNav = function (entries) {
  const [entry] = entries;

  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
};

const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});

headerObserver.observe(header);

///Reveal sections
const allSections = $.querySelectorAll('.section');

const revealSec = function (entries, observer) {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  entry.target.classList.remove('section--hidden');
  observer.unobserve(entry.target);
};

const secObserver = new IntersectionObserver(revealSec, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(function (sec) {
  sec.classList.add('section--hidden');
  secObserver.observe(sec);
});

const imgTargets = $.querySelectorAll('img[data-src]');

const loadImg = function (entries, observer) {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  entry.target.src = entry.target.dataset.src;

  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });

  observer.unobserve(entry.target);
};

const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

imgTargets.forEach(img => imgObserver.observe(img));

////slider

const Slider = function(){
const slides = $.querySelectorAll('.slide');
const btnLeft = $.querySelector('.slider__btn--left');
const btnRight = $.querySelector('.slider__btn--right');
const slider = $.querySelector('.slider');

let curSlide = 0;
const maxSlide = slides.length - 1;

const dotContainer = $.querySelector('.dots');

const createDots = function () {
  slides.forEach(function (_, i) {
    dotContainer.insertAdjacentHTML(
      'beforeend',
      `
    <button class="dots__dot" data-slide ="${i}"></button>
    `
    );
  });
};

const goToSlide = function (slide) {
  slides.forEach(
    (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
  );
};

const nextSlide = function () {
  if (curSlide === maxSlide) {
    curSlide = 0;
  } else {
    curSlide++;
  }

  goToSlide(curSlide);
  activateDot(curSlide);
};

const prevSlide = function () {
  if (curSlide === 0) {
    curSlide = maxSlide;
  } else {
    curSlide--;
  }

  goToSlide(curSlide);
  activateDot(curSlide);
};

const activateDot = function (slide) {
  $.querySelectorAll('.dots__dot').forEach(dot =>
    dot.classList.remove('dots__dot--active')
  );

  $.querySelector(`.dots__dot[data-slide ="${slide}"]`).classList.add('dots__dot--active');
};

const init = function () {
  goToSlide(0);
  createDots();
activateDot(0);
};

init();

btnRight.addEventListener('click', nextSlide);

btnLeft.addEventListener('click', prevSlide);

dotContainer.addEventListener('click', function (e) {
  
  if (e.target.classList.contains('dots__dot')) {
    console.log("dot")
    const { slide } = e.target.dataset;
    goToSlide(slide);
      activateDot(slide);

  }
});

$.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') nextSlide();
  e.key === 'ArrowLeft' && prevSlide();
});
}
Slider();

