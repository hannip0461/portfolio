import { gallery, external, github } from '../layout.mjs'

const { photo, slides } = gallery()
export { slides }

export const intro = `
  <p class="lead">CCTV 경보와 교통 흐름을 함께 분석해 관제자가 현장을 다시 확인할지 운전자에게 우회를 안내할지 판단하도록 돕는 시스템입니다.</p>
  <p>학부 때부터 다뤄 온 NEO 규칙 추론 엔진에 FastAPI로 교통 데이터를 연결했습니다. 현장 신호에 따라 대응 방법을 권하는 규칙을 작성하고, 관제자가 판단 근거를 확인하고 조치를 기록할 수 있는 화면을 만들었습니다.</p>`
export const caption = '터널 진입부에서 차로가 막히고 CCTV 신호도 끊긴 사건입니다.'
const repo = github + '/NEO-Intelligent-ITS-Operator'
export const resourceNote = '비공개 규칙 추론 엔진이 포함돼 있어, GitHub에는 소스 코드 대신 직접 구현한 교통관제 시스템의 설계 문서와 실행 화면, AWS 배포 기록을 공개했습니다.'
export const more = external(repo + '/blob/main/docs/deployment/AWS_EC2_DEPLOYMENT.md','AWS 배포 기록') +
  external(repo + '/releases/tag/v2.1.0','11월 개선 기록')

export const result = `<table data-slide="차로가 막히고 CCTV도 끊긴 상황에서 우회로에 여유가 있을 때만 우회 안내 승인을 요청했습니다.">
      <caption>관측한 상황에 따른 시스템의 권고</caption>
      <thead><tr><th scope="col">관측한 상황</th><th scope="col">권고</th></tr></thead>
      <tbody>
        <tr><th scope="row">차로 차단과 CCTV 신호 단절, 우회로는 원활</th><td><strong>우회 안내 승인 요청</strong></td></tr>
        <tr><th scope="row">본선과 우회로가 모두 혼잡</th><td>교통 상황 재검토</td></tr>
        <tr><th scope="row">시야가 나쁘지만 차량 속도는 정상</th><td>카메라와 현장 재확인</td></tr>
        <tr><th scope="row">레이더만 낙하물 의심 신호 감지</th><td>관찰 후 재확인</td></tr>
        <tr><th scope="row">차량 속도가 다시 회복되는 중</th><td>흐름 관찰</td></tr>
      </tbody>
    </table>`

export const body = `
<section class="split" id="verification">
  <h2>상황에 따라 달라지는 대응</h2>
  <div>
    <p class="lead">차로가 막히고 CCTV 신호도 끊겼을 때는 <strong>우회로가 차량을 더 받을 수 있는지</strong>까지 따져 대응 방법을 정했습니다.</p>
    ${result}
    <p>시연한 다섯 건 중 첫 번째 사례에서만 관제자에게 승인을 요청했습니다. 시스템이 전광판에 띄울 문안을 준비하면 관제자가 판단 근거를 검토하고 안내 여부를 결정합니다.</p>
    <p class="note">다섯 가지 시나리오의 데이터를 재생해 상황에 따라 시스템이 어떤 대응을 권하는지 확인했습니다.</p>
  </div>
</section>
<section class="split" id="decisions">
  <h2 id="analysis-materials">판단 근거와 참고 지침</h2>
  <div>
    <p class="lead">관제자가 “왜 우회를 권했나?”라고 물을 때 필요한 것은 비슷한 사고의 지침이 아니라 이 사건에서 실제로 적용된 규칙입니다.</p>
    <p>출처와 관측 시각이 다른 입력을 엔진이 읽는 공통 형식(Fact)으로 바꿨습니다. 교통 상황을 판단하는 규칙 16개를 포함해 전체 규칙은 43개입니다. 엔진은 판단을 뒷받침하는 근거와 반대되는 근거를 함께 기록하고, 각 근거의 강도를 확신도(CF)로 계산합니다.</p>
    ${photo('project-neo-v2-lineage.jpg','관측값에서 판단까지 적용된 규칙을 따라가는 Neo4j 그래프','관측값과 규칙, 판단의 관계를 Neo4j에 저장해 권고가 나온 경로를 추적할 수 있습니다.')}
    <p>반면 “이럴 때 어떤 절차를 따라야 하나?”에 답하려면 관련 지침이 필요합니다. 표현이 달라도 찾아볼 수 있도록 문서를 임베딩해 Qdrant에서 검색했습니다.</p>
    <p><strong>판단은 규칙 엔진이 내리고 LLM은 그 이유만 설명합니다.</strong> 검색한 지침을 근거로 기존 결론을 바꾸지 않도록 설명과 판단을 분리했습니다.</p>
    ${photo('project-neo-explanation.png','관제자의 질문에 로컬 Gemma4가 규칙 엔진의 판단 근거를 설명하는 화면','관제자의 질문에 LLM이 당시 관측 정보와 적용된 규칙을 바탕으로 판단 이유를 설명하는 화면입니다.<br> <strong>로컬 Gemma4 실행 화면</strong>', { focus: [0.817, 0.505, 0.36, 0.54] })}
    <p>AWS 환경에서는 <span class="term">Amazon Bedrock의</span> <span class="term">Nova 2 Lite로</span> 같은 사건을 설명하게 하고, <span class="term">기존 판단이 바뀌지 않는 것을 확인했습니다.</span></p>
  </div>
</section>
<section class="split" id="evidence">
  <h2>처리 이력과 인계<small>2026년 11월 개선</small></h2>
  <div>
    <p>교통 흐름이 회복되면 같은 사건의 권고도 달라집니다. 가장 최근 판단만 남기면 앞선 담당자가 왜 우회를 검토했는지 알 수 없습니다.</p>
    <p>판단마다 감사 ID와 당시 관측값, 적용된 규칙을 저장해 관제자가 바뀌어도 이력 화면에서 이전 판단의 근거와 조치 결과를 확인할 수 있도록 했습니다.</p>
    <div class="pair">
      ${photo('project-neo-v2-logs.jpg','관제 사건별 판단과 조치 기록','이전 판단과 조치 결과 확인')}
      ${photo('project-neo-handoff.png','인계받을 담당자와 인계 사유를 정하는 창','사건을 넘길 담당자 지정')}
    </div>
    <p>인계를 취소하거나 다른 담당자가 인수한 뒤 이력을 대조했습니다. 처리에 실패해 다시 시도한 경우와 종결한 사건을 다시 연 경우도 확인했습니다.</p>
  </div>
</section>
<section id="architecture" class="split">
  <h2>시스템 구조</h2>
  ${photo('project-neo-system-architecture.png','FastAPI로 입력 형식을 맞춘 뒤 규칙 판단, 근거 조회, 사건 처리로 이어지는 구조','관제 화면과 FastAPI, 규칙 엔진, Neo4j, Qdrant를 Docker Compose로 묶어 AWS EC2에 배포했습니다.')}
</section>`
