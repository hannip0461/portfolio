# 김민진 포트폴리오

[포트폴리오 보기](https://hannip0461.github.io/portfolio/)

프로젝트 제목을 누르면 상세 설명이 열리고, 사진을 누르면 자료를 확대할 수 있습니다.

## 로컬에서 보기

Node.js 22에서 `npm ci` 후 `npm run dev`를 실행합니다. 수정한 내용은 `npm run build`를 다시 실행하고 브라우저를 새로고침하면 반영됩니다. `dist/index.html`을 직접 열어도 됩니다.

- `src/home.mjs`: 소개, 경력, 교육, 발표
- `src/projects.mjs`: 프로젝트 순서, 요약, 대표 사진, 상세 목차
- `src/projects/`: 각 프로젝트의 본문과 근거 자료
- `src/layout.mjs`: 공통 메뉴, 사진, 상세 페이지 구조

`npm test`로 브라우저 스크립트 문법과 페이지 간 연결을 검사합니다. `npm run build:pages`는 참조한 자료와 라이선스만 정적 페이지와 함께 `dist`에 복사합니다.

## 출처

[프리텐다드](https://github.com/orioncactus/pretendard) 글꼴은 [SIL Open Font License](public/assets/Pretendard-LICENSE.txt)를 따릅니다. 기존 화면에서 사용했던 [HTML5 UP 원작](https://html5up.net/editorial)의 [디자인 라이선스](public/assets/CC-BY-3.0.txt)와 [기술 아이콘 출처](public/images/tech/출처.txt)도 보존했습니다.
