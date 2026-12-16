import { projects } from './projects.mjs'
import { page, workLink, url, photo, cover, arrow } from './layout.mjs'

export const projectPages = await Promise.all(projects.map(async p => [p, await import(`./projects/${p.id}.mjs`)]))

function proofLinks(p) {
  const [anchor, label] = p.links[0]
  const link = `<a class="proof" href="${url(p)}#${anchor}">${label} 보기</a>`
  if (!p.extraProof) return link
  return `<div class="proofs">
        ${link}
        <a class="proof" href="${url(p)}#${p.extraProof.anchor}">${p.extraProof.label} 보기</a>
      </div>`
}

const featured = projectPages.slice(0, 3).map(([p, content]) => `
    <article id="work-${p.id}" class="${p.id}" data-gallery="${p.name}">
      ${cover(p, content, true)}
      <p class="role">${p.role}</p>
      <h3>${workLink(p)}</h3>
      <p>${p.homeSummary ?? p.summary} <span class="result">${p.result}</span>${p.extraProof?.result ? `<span class="result">${p.extraProof.result}</span>` : ''}</p>
      ${proofLinks(p)}
    </article>`).join('')

const more = projectPages.slice(3).map(([p, content]) => `
    <article id="work-${p.id}" data-gallery="${p.name}">
      ${cover(p, content, true)}
      <h3>${workLink(p)}</h3>
      <p>${p.summary}</p>
    </article>`).join('')

export const home = page(`
<section id="about" class="intro">
  <h1 id="author-name">김민진</h1>
  <img src="images/profile-kim-minjin.webp" width="198" height="198" alt="">
  <div>
    <p>(주)모아데이타에서 서버 장애 대응 챗봇의 <b class="term">C/C++ 규칙 추론 엔진</b> 개발과 유지보수를 전담했습니다.</p>
    <p>기능을 구현한 뒤에는 통신이 끊기거나 같은 요청이 반복되는 상황에서도 의도한 대로 동작하는지 직접 확인합니다.</p>
  </div>
</section>
<section id="projects">
  <h2 id="projects-title">대표 프로젝트</h2>
  <nav class="jump" aria-label="대표 프로젝트 바로가기">
    <a href="#work-hifive">스마트 톨링${arrow}</a><a href="#work-neo">교통관제${arrow}</a><a href="#work-astra">게임 서버${arrow}</a>
  </nav>
  <div class="featured">${featured}</div>
</section>
<section class="split" id="experience">
  <h2>경력과 교육</h2>
  <div class="history">
    <article>
      <h3>(주)모아데이타 <span>AI Lab 센터 매니저</span></h3>
      <span class="period">2021.07 – 2022.12</span>
      <p>서버에 이상이 생기면 챗봇이 운영자에게 대응 방법을 안내합니다. 저는 어떤 대응 가이드를 보여줄지 판단하는 <b class="term">C/C++ 규칙 추론 엔진</b>을 개발하고 유지보수했습니다.</p>
      <p>Python 프로그램이 넘겨주던 데이터를 엔진이 직접 조회할 수 있도록 MariaDB C API를 연동했습니다.</p>
      <p>엔진은 이벤트 ID로 이상이 발생한 서버와 시각을 확인한 뒤, <b>당시의 이상 점수와 서버 지표 17종</b>을 규칙과 대조해 대응 가이드를 고릅니다.</p>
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
      <p>한국지능형교통체계협회 교육 과정에서 네 차례 팀장을 맡았습니다. HI-FIVE 관제 화면을 설계할 때 장비 위치를 보여주는 지도와 성능 그래프 중 무엇을 먼저 보여줄지 팀원들의 의견이 갈렸습니다.</p>
      <p>저는 지도에 장비 위치를 표시하고 같은 화면에서 서버 상태와 트래픽도 한눈에 볼 수 있게 하자고 제안했습니다. 장비별 통신 상태는 상세 화면에서 확인하기로 합의한 뒤 팀원들과 화면 시안을 만들었습니다.</p>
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
    <h3 id="talk-hifive-title">HI-FIVE 스마트 톨링 발표</h3>
    <p>MQTT와 WebTransport로 각각 이미지 3,000장을 보내고 전체 전송 시간을 비교해 발표했습니다.</p>
    <p>에스트래픽 본사에서는 유선을 끊어도 통행 기록이 LTE 예비망을 거쳐 서버에 도착하는 모습을 시연했습니다.</p>
    <div class="pair" data-gallery="HI-FIVE 발표">
      ${photo('talk-hifive-hq.jpg','에스트래픽 본사에서 이미지 전송 시험 결과를 설명하는 김민진','유선망과 LTE 모의 환경에서 측정한 이미지 전송 시간')}
      ${photo('talk-hifive-class.jpg','교육장에서 번호판 인식에 쓰는 영상 영역을 설명하는 김민진','교육장 발표에서는 두 차로의 영상을 합치는 방법을 설명했습니다.')}
    </div>
    <div class="talk" data-gallery="가구 쇼핑몰 발표">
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
    <dt>C/C++ 응용 소프트웨어</dt><dd>(주)모아데이타에서 규칙 추론 엔진에 MariaDB C API를 연동하고 명령어 8개를 추가했습니다. Windows와 Linux에서 엔진을 빌드했습니다.</dd>
    <dt>추론과 검색</dt><dd><a href="project-neo.html#decisions">NEO</a>에서는 FastAPI로 규칙 추론 엔진을 연결했습니다. 판단 근거는 Neo4j에 저장하고 관련 지침은 Qdrant로 검색했습니다.<br>판단은 규칙 추론 엔진이 내리고, Amazon Bedrock으로 연동한 LLM은 그 근거를 관제자가 이해하기 쉬운 말로 설명하도록 설계했습니다.</dd>
    <dt>번호판 인식</dt><dd><a href="project-hifive.html#model-validation">HI-FIVE</a>에서 팀원들과 번호판을 찾는 YOLO와 문자를 읽는 <span class="term">CRNN-OCR</span>을 학습하고 시험했습니다.<br>저는 Jetson Orin Nano에서 두 모델이 실시간으로 영상을 처리하도록 추론 환경을 구성했습니다.</dd>
    <dt>장치와 서버 통신</dt><dd><a href="project-hifive.html#phase1">HI-FIVE 1차</a>에서는 Python과 aioquic으로 WebTransport 수신 서버를, FastAPI로 상태 조회 기능을 만들었습니다.<br><a href="project-hifive.html#phase2">HI-FIVE 2차</a>에서는 Spring Boot로 카메라 품질 분석 결과를 DB에 저장했습니다.</dd>
    <dt>서버와 데이터베이스</dt><dd><a href="project-astra.html">ASTRA</a>는 C#과 .NET, PostgreSQL로, <a href="project-edusync.html">EduSync</a>는 PHP와 SQL Server로 구현했습니다.</dd>
  </dl>
</section>`)
