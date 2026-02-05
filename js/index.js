var mySwiper = new Swiper('.MySwiper', {
  initialSlide: 0,
  slidesPerView: "auto",
  direction: 'vertical',
  loop: false,
  mousewheel: {
    forceToAxis: true,
  },
  keyboard: {
    enabled: true,
    onlyInViewport: true
  },
  speed: 500,
  on: {
    slideChange: function () {
      let indexObj = {
        0: 'NAV1',
        1: 'NAV2',
      }
      hederChangeNav(indexObj[this.activeIndex]);
    },
  },
})


// 导航栏事件
function hederChangeNav (val) {
  $('.header .nav_item').removeClass('active');
  switch (val) {
    case 'NAV1':
      $('.header .nav_item.NAV1').addClass('active');
      mySwiper.slideTo(0);
      break;
    case 'NAV2':
      $('.header .nav_item.NAV2').addClass('active');
      mySwiper.slideTo(1);
      break;
  }
}