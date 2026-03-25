// 쿠팡 상품 이미지에 우클릭 가능하도록 right-click 차단 해제
document.addEventListener('contextmenu', (e) => {
  e.stopImmediatePropagation();
}, true);
