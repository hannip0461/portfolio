import { gallery, external, github } from '../layout.mjs'

const { photo, slides } = gallery()
export { slides }

const repo = github + '/ASTRA-LiveOps-Server'
export const intro = `
  <p class="lead">게임 콘텐츠를 잘못 배포했을 때 이전 버전으로 되돌리고, 피해를 본 플레이어에게만 보상을 보낼 수 있는 운영 서버입니다.</p>
  <p>서버와 관리자 화면을 직접 만들었습니다. 플레이어가 지급 완료 응답을 받지 못해 같은 우편의 보상을 다시 청구하더라도 재화는 한 번만 지급되도록 했습니다.</p>`
export const caption = '보상 우편 생성과 재화 지급, 콘텐츠 배포 내역을 확인하는 화면입니다.'
export const more = external(repo + '/actions/workflows/ci.yml', '자동 검증 기록')

export const result = `<table data-slide="같은 우편을 다시 청구했을 때 추가로 지급된 재화는 0 ELIF였습니다." class="numeric">
      <caption>통합 데모 재화 변동 기록</caption>
      <thead><tr><th scope="col">처리 내역</th><th scope="col">변동</th><th scope="col">잔액</th></tr></thead>
      <tbody>
        <tr><th scope="row">초기 지급</th><td>+500</td><td>500</td></tr>
        <tr><th scope="row">뽑기 1회</th><td>−100</td><td>400</td></tr>
        <tr><th scope="row">보상 우편 수령</th><td>+200</td><td>600</td></tr>
        <tr><th scope="row">같은 우편 재청구</th><td><strong>0</strong></td><td>600</td></tr>
      </tbody>
    </table>`

export const body = `
<section class="split" id="reward-reclaim-result">
  <h2>보상 우편을 다시 청구한 결과</h2>
  <div>
    <p class="lead">첫 청구 때 200 ELIF를 받았습니다. 같은 우편을 다시 청구해도 <strong>추가 지급은 없었고</strong> 잔액은 600 ELIF 그대로였습니다.</p>
    ${result}
    ${external(repo + '/blob/main/output/demo/integrated-demo-evidence.json','통합 데모 실행 기록')}
    <p>Orleans Grain에서 플레이어별 요청을 순서대로 처리했습니다. 요청마다 식별 키를 붙이고 재화 변동과 완료 응답을 하나의 PostgreSQL 트랜잭션에 저장했습니다. 같은 키로 같은 요청이 다시 오면 저장해 둔 응답을 돌려줍니다.</p>
    <h3>잔액을 초과하는 차감 요청이 한꺼번에 들어오면</h3>
    <p>메모리 저장소에서 한 계정의 잔액을 10으로 설정하고, 1씩 차감하는 요청 50개를 동시에 보냈습니다. <span class="term">그중 <strong>10개만 성공했고 잔액은 0</strong>이었습니다.</span></p>
    ${external(repo + '/blob/main/tests/Astra.ConcurrencyTests/PlayerAccountConcurrencyTests.cs','동시 차감 테스트 코드')}
  </div>
</section>
<section class="split" id="decisions">
  <h2 id="evidence">잘못된 배포를 되돌리고 보상하는 과정</h2>
  <div>
    <p>콘텐츠를 잘못 배포한 경우 운영자가 이전 버전으로 되돌릴 수 있도록 했습니다. 보상 우편을 만들 때는 운영자가 지정한 명단을 서버에 따로 저장해 해당 플레이어만 <span class="term">보상을 받을 수 있도록 했습니다.</span></p>
    ${photo('project-astra-content-ops.png','콘텐츠 배포와 복구','운영자가 콘텐츠 버전을 확인하고 이전 버전으로 되돌리는 화면입니다.')}
    ${photo('project-astra-incident-mail.png','영향 대상자에게 보낼 보상 우편 설정','관리자가 대상과 지급액을 지정하는 화면입니다. 위의 재청구 시험과는 별도의 예시입니다.')}
  </div>
</section>
<section id="verification" class="split">
  <h2>작업 도중 서버가 멈춘다면</h2>
  <div>
    <p>플레이어는 보상이 지급됐는지 바로 알고 싶지만 운영 통계가 갱신될 때까지 기다릴 필요는 없습니다. 재화 변동과 후속 작업 목록(Outbox)을 한 번에 저장한 뒤 먼저 응답하고, 나머지 일은 별도 프로그램(Worker)에 맡겼습니다.</p>
    <h3>Worker 강제 종료와 복구 시험</h3>
    <p>Worker가 작업을 보낸 뒤 전송 완료를 기록하기 전에 멈추면, 다른 Worker가 같은 작업을 다시 보내 결과가 두 번 반영될 수 있습니다. 이를 막기 위해 받는 쪽에서 이벤트 ID로 중복을 걸러 내도록 했습니다.</p>
    <p>PostgreSQL 통합 시험에서는 받는 서버가 처리를 마친 직후 Worker를 강제로 종료했습니다. 다른 Worker가 같은 <strong>작업을 다시 보낸 뒤에도 처리 기록은 한 건</strong>이었습니다.</p>
    ${external(repo + '/blob/main/tests/Astra.IntegrationTests/PostgresPlayerAccountStoreTests.cs#L440-L480','Worker 강제 종료와 복구 테스트 코드')}
    <div class="pair" id="server-metrics">
      ${photo('project-astra-outbox.png','재시도 대기 중인 작업과 실패한 작업의 관리 화면','작업 상태와 재시도 내역')}
      ${photo('project-astra-observability.png','서버 처리 지표와 이벤트 발행 현황','서버와 후속 작업 모니터링')}
    </div>
    <p class="note">단위, 동시성, 장애 주입, 통합 테스트 108건을 통과했습니다.</p>
  </div>
</section>
<section id="architecture" class="split">
  <h2>시스템 구조</h2>
  ${photo('project-astra-system-architecture.png','플레이어 요청 처리, PostgreSQL 트랜잭션, 후속 작업과 운영자 복구 경로','재화 지급 전에 마칠 일과 응답 후에도 계속할 일을 구분했습니다.')}
</section>`
