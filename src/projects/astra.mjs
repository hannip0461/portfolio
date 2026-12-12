import { photo, external, github } from '../layout.mjs'

const repo = github + '/ASTRA-LiveOps-Server'
export const intro = `
  <p class="lead">게임 콘텐츠를 잘못 배포했을 때 이전 버전으로 되돌리고, 피해를 본 플레이어에게만 보상을 보낼 수 있는 운영 서버입니다.</p>
  <p>서버와 관리자 화면을 직접 만들었습니다. 보상은 지급됐는데 응답이 도착하지 않으면 플레이어는 같은 우편을 다시 청구할 수 있습니다. 이때 재화가 두 번 지급되지 않도록 했습니다.</p>`
export const caption = '운영자가 콘텐츠 버전을 확인하고 이전 버전으로 되돌리는 화면입니다.'
export const more = external(repo + '/actions/workflows/ci.yml', '자동 검증 기록')

export const body = `
<section class="split" id="reward-reclaim-result">
  <h2>보상 우편을 다시 청구한 결과</h2>
  <div>
    <p class="lead">첫 청구로 200 ELIF를 받은 뒤 같은 우편을 다시 청구했습니다. 잔액은 <strong>600 ELIF</strong> 그대로였습니다.</p>
    <table class="numeric">
      <caption>통합 데모 재화 변동 기록</caption>
      <thead><tr><th scope="col">처리 내역</th><th scope="col">변동</th><th scope="col">잔액</th></tr></thead>
      <tbody>
        <tr><th scope="row">초기 지급</th><td>+500</td><td>500</td></tr>
        <tr><th scope="row">뽑기 1회</th><td>−100</td><td>400</td></tr>
        <tr><th scope="row">보상 우편 수령</th><td>+200</td><td>600</td></tr>
        <tr><th scope="row">같은 우편 재청구</th><td>0</td><td><strong>600</strong></td></tr>
      </tbody>
    </table>
    ${external(repo + '/blob/main/output/demo/integrated-demo-evidence.json','통합 데모 실행 기록')}
    <p>Orleans Grain에서 플레이어별 요청을 순서대로 처리했습니다. 요청마다 식별 키를 붙이고 재화 변동과 완료 응답을 하나의 PostgreSQL 트랜잭션에 저장했습니다. 같은 키로 같은 요청이 다시 오면 저장해 둔 응답을 돌려줍니다.</p>
    <h3>잔액보다 많은 요청이 한꺼번에 들어오면</h3>
    <p>재청구와 별도로, 잔액 10에서 1씩 차감하는 요청 50개를 동시에 보냈습니다. <strong>10개만 성공했고 잔액은 0</strong>이었습니다. 이 시험은 실제 DB가 아닌 메모리 저장소에서 계정별 동시 처리만 검증했습니다.</p>
    ${external(repo + '/blob/main/tests/Astra.ConcurrencyTests/PlayerAccountConcurrencyTests.cs','동시 차감 테스트 코드')}
  </div>
</section>
<section class="split" id="decisions">
  <h2 id="evidence">보상 대상을 정한 시점</h2>
  <div>
    <p>이전 버전으로 되돌려도 잘못된 설정으로 이미 플레이한 사람의 손실은 남습니다. 나중에 접속한 사람까지 보상을 받지 않도록, 롤백 시점에 해당 버전의 영향을 받은 플레이어 명단을 확정했습니다.</p>
    ${photo('project-astra-incident-mail.png','영향 대상자에게 보낼 보상 우편 설정','관리자가 대상과 지급액을 지정하는 화면입니다. 위의 재청구 시험과는 별도의 예시입니다.')}
  </div>
</section>
<section id="verification" class="split">
  <h2>작업 도중 서버가 멈춘다면</h2>
  <div>
    <p>플레이어는 보상이 지급됐는지 바로 알고 싶지만 운영 통계가 갱신될 때까지 기다릴 필요는 없습니다. 재화 변동과 후속 작업 목록(Outbox)을 한 번에 저장한 뒤 먼저 응답하고, 나머지 일은 별도 프로그램(Worker)에 맡겼습니다.</p>
    <h3>결과가 반영된 직후 Worker를 종료했습니다.</h3>
    <p>이벤트를 받는 쪽은 이미 처리했지만 보낸 쪽에는 아직 완료 표시가 남지 않은 순간입니다. 일정 시간이 지나 다른 Worker가 같은 작업을 다시 보내면 결과가 두 번 반영될 수 있습니다.</p>
    <p>받는 쪽에서 이벤트 ID로 중복을 걸러 내도록 했습니다. PostgreSQL 통합 시험에서 <strong>작업을 다시 보낸 뒤에도 처리 기록은 한 건</strong>이었습니다.</p>
    ${external(repo + '/blob/main/tests/Astra.IntegrationTests/PostgresPlayerAccountStoreTests.cs#L440-L480','Worker 강제 종료와 복구 테스트 코드')}
    <div class="pair" id="server-metrics">
      ${photo('project-astra-outbox.png','재시도 대기 중인 작업과 실패한 작업의 관리 화면','작업 상태와 재시도 내역')}
      ${photo('project-astra-observability.png','서버 처리 지표와 이벤트 발행 현황','서버와 후속 작업 모니터링')}
    </div>
    <p class="note">단위, 동시성, 장애 주입, 통합 테스트 108건을 통과했습니다. 실제 서비스의 처리량을 측정한 수치는 아닙니다.</p>
  </div>
</section>
<section id="architecture" class="split">
  <h2>시스템 구조</h2>
  ${photo('project-astra-system-architecture.png','플레이어 요청 처리, PostgreSQL 트랜잭션, 후속 작업과 운영자 복구 경로','재화 지급 전에 마칠 일과 응답 후에도 계속할 일을 구분했습니다.')}
</section>`
