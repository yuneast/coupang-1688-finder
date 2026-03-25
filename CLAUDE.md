# coupang-1688-finder

## 프로젝트 개요
쿠팡 상품 검색 결과에서 상품 이미지를 우클릭하면 1688에서 이미지 검색을 자동으로 실행하는 크롬 익스텐션.

## 기술 스택
- Chrome Extension Manifest V3
- Vanilla JS (content script, service worker)
- 별도 프레임워크 없음

## 파일 구조
- `manifest.json` — 익스텐션 설정, 권한, 호스트 매칭
- `background.js` — service worker. 컨텍스트 메뉴 등록 및 클릭 이벤트 처리
- `content.js` — 쿠팡 페이지에 주입. 우클릭 차단 해제
- `icons/` — 16/48/128px 아이콘

## 동작 흐름
1. 쿠팡(`coupang.com`) 접속 시 content.js 주입 → 우클릭 차단 해제
2. 이미지 우클릭 → "1688에서 이미지 검색" 컨텍스트 메뉴 표시
3. 클릭 시 background.js에서 이미지 URL을 `s.1688.com/image/input.htm?imageAddress=` 에 붙여 새 탭 오픈

## 개발 시 주의사항
- Manifest V3 기준 (service worker, `chrome.contextMenus`)
- `host_permissions`은 `https://www.coupang.com/*` 만 지정
- 1688 이미지 검색 URL 파라미터: `imageAddress` (인코딩된 이미지 URL)

## 로컬 테스트
1. 크롬 주소창에 `chrome://extensions` 입력
2. 우측 상단 "개발자 모드" 활성화
3. "압축 해제된 확장 프로그램 로드" → 이 폴더 선택
