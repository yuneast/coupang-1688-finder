// 컨텍스트 메뉴 생성
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "search1688",
    title: "1688에서 이미지 검색",
    contexts: ["image"],
    documentUrlPatterns: ["https://www.coupang.com/*"]
  });
});

// 메뉴 클릭 이벤트 처리
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "search1688" && info.srcUrl) {
    const imageUrl = encodeURIComponent(info.srcUrl);
    const searchUrl = `https://s.1688.com/image/input.htm?imageAddress=${imageUrl}`;
    chrome.tabs.create({ url: searchUrl });
  }
});
