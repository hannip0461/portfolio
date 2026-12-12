import { projects } from './projects.mjs'
import { page, workLink, url, photo } from './layout.mjs'

// 홈에서는 각 프로젝트의 대표 화면과 관련 자료만 넘겨 본다.
const previews = {
  hifive: [
    ['hifive-transport-comparison.png', '이미지 3,000장 전송 시간 비교'],
    ['project-hifive-pdm.png', '카메라별 번호판 인식 품질 진단']
  ],
  neo: [
    ['project-neo-v2-lineage.jpg', '관제 판단에 사용한 관측값과 규칙'],
    ['project-neo-v2-logs.jpg', '사건별 판단과 조치 기록']
  ],
  astra: [
    ['project-astra-incident-mail.png', '배포 오류의 영향을 받은 플레이어에게 보낼 보상 우편 설정'],
    ['project-astra-outbox.png', '실패한 후속 작업과 재시도 내역']
  ],
  edusync: [['edusync-api-cover.png', '시청 기록을 보내고 진행 상태를 조회하는 API 문서']],
  furniture: [
    ['project-furniture-detail.jpg', '상품 선택과 바로구매'],
    ['project-furniture-checkout.jpg', '선택한 상품과 배송 정보를 확인하는 주문서'],
    ['project-furniture-admin.jpg', '관리자 주문 현황']
  ],
  incheon: [
    ['project-incheon-leisure.jpg', '휴양관광 목록'],
    ['project-incheon-food-overview.jpg', '지역 음식과 추천 식당'],
    ['project-incheon-events.jpg', '문화행사 정보']
  ]
}

function cover(p, eager = false) {
  return photo(p.cover, p.alt, '', eager) + previews[p.id].map(([file, label]) =>
    `<a hidden data-slide href="images/${file}">${label}</a>`).join('')
}

const featured = projects.slice(0, 3).map(p => `
    <article id="work-${p.id}" class="${p.id}" data-gallery="${p.name}">
      ${cover(p, true)}
      <p class="role">${p.role}</p>
      <h3>${workLink(p)}</h3>
      <p>${p.summary}</p>
      <a class="proof" href="${url(p)}#${p.links[0][0]}">${p.links[0][1]} 보기</a>
    </article>`).join('')

const more = projects.slice(3).map(p => `
    <article id="work-${p.id}" data-gallery="${p.name}">
      ${cover(p)}
      <h3>${workLink(p)}</h3>
      <p>${p.summary}</p>
    </article>`).join('')

export const home = page(`
<section id="about" class="intro">
  <h1 id="author-name">김민진</h1>
  <img src="images/profile-kim-minjin.png" width="198" height="198" alt="">
  <div>
    <p>(주)모아데이타에서 장애 대응 챗봇의 <b class="term">C/C++ 규칙 추론 엔진</b> 개발과 유지보수를 전담했습니다.</p>
    <p>연결이 끊기거나 같은 요청이 다시 왔을 때도 기록이 정확히 남는지 시험합니다.</p>
  </div>
</section>
<section id="projects">
  <h2 id="projects-title">대표 프로젝트</h2>
  <nav class="jump" aria-label="대표 프로젝트 바로가기">
    <a href="#work-hifive">HI-FIVE</a><a href="#work-neo">NEO</a><a href="#work-astra">ASTRA</a>
  </nav>
  <div class="featured">${featured}</div>
</section>
<section class="split" id="experience">
  <h2>경력과 교육</h2>
  <div class="history">
    <article>
      <h3>(주)모아데이타 <span>AI Lab 센터 매니저</span></h3>
      <span class="period">2021.07 – 2022.12</span>
      <p>서버에서 이상이 감지되면 운영자에게 대응 방법을 안내하는 챗봇에서 <b>C/C++ 규칙 추론 엔진</b>의 개발과 유지보수를 전담했습니다.</p>
      <p>기존에는 Python 프로그램이 이상 점수와 서버 지표를 엔진에 넘겼습니다. MariaDB C API를 연동해 <b>엔진이 이상 점수와 서버 지표 17종을 DB에서 직접 읽도록</b> 바꿨습니다.</p>
      <p>DB 연결과 이벤트 조회, 가이드 생성 등 명령어 8개를 추가했습니다. 테스트 환경에서 이벤트를 입력해 대응 가이드가 DB에 저장되는 것까지 확인했습니다.</p>
      <p>Windows에서는 Visual Studio로, Linux에서는 Makefile로 엔진을 빌드했습니다.</p>
    </article>
    <article>
      <h3>대영전기 <span>현장 행정 / 계약직</span></h3>
      <span class="period">2024.11 – 2025.12</span>
      <p>현대자동차 울산 도장공장 전기공사 현장에서 출역 인원과 근태 자료를 정리하고, 자재 입출고와 안전 서류 관리를 도왔습니다.</p>
    </article>
    <article>
      <h3>스마트 모빌리티 DX Academy</h3>
      <span class="period">2025.12 – 2026.07</span>
      <p>한국지능형교통체계협회 교육 과정에서 네 차례 팀장을 맡았습니다. 에스트래픽 연계 프로젝트에서는 팀원들과 번호판 인식 기능을 만들고, 통행 기록을 받는 서버와 LTE 예비망을 맡았습니다.</p>
    </article>
    <article>
      <h3>유원대학교 <span>스마트IT학과 졸업</span></h3>
      <span class="period">2015.03 – 2022.02</span>
      <p>학점 4.13 / 4.5. 재학 중 <span class="term">(주)모아데이타</span>에 입사했습니다.</p>
    </article>
    <p class="credentials"><span>정보처리기사</span><span>SQLD</span><span>리눅스마스터 2급</span></p>
  </div>
</section>
<section id="presentations" class="split">
  <h2 id="presentation-title">팀 프로젝트 발표</h2>
  <div>
    <h3 id="talk-hifive-title">에스트래픽 본사 발표</h3>
    <p>통행 기록을 어떤 방식으로 전송할지 결정하기 위해 두 통신 방식으로 이미지 3,000장을 보냈습니다. 본사에서는 시험 결과를 비교하고, 유선을 끊었을 때 LTE로 전환되는 과정도 시연했습니다.</p>
    <div class="pair" data-gallery="HI-FIVE 발표">
      ${photo('talk-hifive-hq.jpg','에스트래픽 본사에서 통신 방식별 전송 시간을 설명하는 김민진','본사에서 발표한 전송 성능 비교 결과')}
      ${photo('talk-hifive-class.jpg','교육장에서 번호판 인식에 쓰는 영상 영역을 설명하는 김민진','교육장 발표에서는 두 차로의 영상을 합치는 방법을 설명했습니다.')}
    </div>
    <div class="row" data-gallery="가구 쇼핑몰 발표">
      ${photo('talk-furniture-product.jpg','팀원들과 구현한 상품 상세 화면을 소개하는 김민진')}
      <div><h3 id="talk-furniture-title">가구 쇼핑몰 발표</h3><p>시스템 아키텍처부터 사용자 스토리보드까지 발표했습니다.</p></div>
    </div>
  </div>
</section>
<section class="split" id="more">
  <h2>다른 프로젝트</h2>
  <div class="list">${more}</div>
</section>
<section class="split" id="skills">
  <h2>기술과 사용 경험</h2>
  <dl>
    <dt>C/C++ 응용 소프트웨어</dt><dd>(주)모아데이타에서 규칙 추론 엔진을 개발하고 유지보수했습니다. 헬스케어 데이터 사이의 관계는 온톨로지로 설계했습니다.</dd>
    <dt>추론과 검색</dt><dd><a href="project-neo.html#decisions">NEO</a>에서 FastAPI로 규칙 엔진을 연결하고, Neo4j에 판단 근거를 저장했습니다. 관련 지침은 Qdrant로 검색했습니다.</dd>
    <dt>장치와 서버 통신</dt><dd><a href="project-hifive.html#phase1">HI-FIVE</a>에서 WebTransport로 통행 기록을 받고 Spring Boot로 카메라 분석 결과를 DB에 연동했습니다.</dd>
    <dt>서버와 데이터베이스</dt><dd><a href="project-astra.html">ASTRA</a>는 C#과 .NET, PostgreSQL로, <a href="project-edusync.html">EduSync</a>는 PHP와 SQL Server로 구현했습니다.</dd>
  </dl>
</section>`)
