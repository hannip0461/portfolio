import { photo, external, github } from '../layout.mjs'

export const intro = `
  <p class="lead">카메라 영상과 교통 흐름을 함께 살펴, 관제자가 현장을 재확인할지 운전자에게 우회를 안내할지 판단하도록 돕는 시스템입니다.</p>
  <p>학부 때부터 다뤄 온 NEO 규칙 추론 엔진에 FastAPI로 교통 데이터를 연결했습니다. 현장 신호에 따라 대응 방법을 권하는 규칙을 작성하고, 관제자가 판단 근거를 확인하고 조치를 기록할 수 있는 화면을 만들었습니다.</p>`
export const caption = '터널 진입부에서 차로가 막히고 CCTV 신호도 끊긴 사건입니다.'
const repo = github + '/NEO-Intelligent-ITS-Operator'
export const more = external(repo + '/blob/main/docs/deployment/AWS_EC2_DEPLOYMENT.md','AWS 배포 기록') +
  external(repo + '/releases/tag/v2.1.0','11월 개선 기록')

export const body = `
<section class="split" id="verification">
  <h2>상황에 따라 달라지는 대응</h2>
  <div>
    <p class="lead">시연한 사건 다섯 건 중 전광판 우회 안내를 승인해 달라는 요청은 한 건뿐이었습니다.</p>
    <table>
      <caption>관측한 상황에 따른 시스템의 권고</caption>
      <thead><tr><th scope="col">관측한 상황</th><th scope="col">권고</th></tr></thead>
      <tbody>
        <tr><th scope="row">차로 차단과 CCTV 신호 단절</th><td><strong>관제자 승인 요청</strong></td></tr>
        <tr><th scope="row">시야가 나쁘지만 차량 속도는 정상</th><td>카메라와 현장 재확인</td></tr>
        <tr><th scope="row">레이더만 낙하물 의심 신호 감지</th><td>관찰 후 재확인</td></tr>
        <tr><th scope="row">본선과 우회로가 모두 혼잡</th><td>교통 상황 재검토</td></tr>
        <tr><th scope="row">차량 속도가 다시 회복되는 중</th><td>흐름 관찰</td></tr>
      </tbody>
    </table>
    <p>차로가 막히고 영상도 끊겼다면 우회로가 차량을 더 받을 수 있는지 따집니다. 여유가 있을 때는 전광판에 띄울 우회 문안을 준비합니다. 실제로 안내할지는 관제자가 근거를 검토하고 결정합니다.</p>
    <p class="note">시나리오와 재생 데이터로 동작을 확인했습니다. 실제 CCTV 수신과 전광판 송출, 현장 판단 정확도는 검증 범위에 포함하지 않았습니다.</p>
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
  </div>
</section>
<section class="split" id="evidence">
  <h2>처리 이력과 인계<small>2026년 11월 개선</small></h2>
  <div>
    <p>교통 흐름이 회복되면 같은 사건의 권고도 달라집니다. 가장 최근 판단만 남기면 앞선 담당자가 왜 우회를 검토했는지 알 수 없습니다.</p>
    <p>판단마다 감사 ID와 당시 관측값, 적용된 규칙을 저장했습니다. 관제자가 바뀌어도 이력 화면에서 이전 판단의 근거와 조치 결과를 다시 볼 수 있습니다.</p>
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
