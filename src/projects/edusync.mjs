import { photo, external, github } from '../layout.mjs'

export const intro = `
  <p class="lead">휴대폰이나 PC에서 강의를 멈췄다가 마지막으로 본 곳부터 이어 볼 수 있도록 시청 기록을 관리하는 API를 만들었습니다.</p>
  <p>150초까지 봤다가 100초로 되감았다면, 다음에 강의를 열었을 때 어디서 시작해야 할까요? 재생기가 보낸 순서와 서버가 받은 순서가 다를 때를 시험했습니다.</p>`
export const caption = '뒤늦게 도착한 기록은 이력에 남기되 이어보기 위치는 바꾸지 않습니다.'
const demo = external('https://hannip0461.github.io/edusync-learning-api/demo-result.html', 'HTTP 요청과 SQL Server 검증 결과')
export const more = external(github + '/edusync-learning-api/blob/main/TROUBLESHOOTING.md','IIS 연동 문제와 해결 기록')

export const body = `
<section class="split" id="verification">
  <h2>늦게 온 기록과 직접 되감은 기록</h2>
  <div>
    <p class="lead">사용자는 강의를 150초까지 본 뒤 100초로 돌아갔습니다. 서버에는 100초 기록이 먼저 도착했습니다.</p>
    <table class="numeric">
      <caption>같은 강의에서 서버에 기록이 도착한 순서</caption>
      <thead><tr><th scope="col">수신한 기록</th><th scope="col">이어보기</th><th scope="col">최대 시청 위치</th></tr></thead>
      <tbody>
        <tr><th scope="row">100초</th><td>100초</td><td>100초</td></tr>
        <tr><th scope="row">뒤늦게 온 150초</th><td><strong>100초</strong></td><td>150초</td></tr>
        <tr><th scope="row">50초로 되감기</th><td><strong>50초</strong></td><td>150초</td></tr>
      </tbody>
    </table>
    ${demo}
    <p>뒤늦게 150초 기록이 도착했을 때 이어보기 위치는 바뀌지 않았습니다. 그 후 사용자가 직접 50초로 되감자 이어보기 위치도 50초로 바뀌었습니다.</p>
  </div>
</section>
<section class="split" id="decisions">
  <h2>시청 기록을 저장하는 기준</h2>
  <div>
    <p>기록을 도착 순서대로 덮어쓰면 사용자가 되감은 위치를 잃습니다. 반대로 늦게 온 기록을 버리면 어디까지 봤는지 알 수 없습니다.</p>
    <p>시청 이력은 따로 보관했습니다. 이어보기 위치는 같은 재생 세션에서는 이벤트 순서로, 세션이 다르면 기록이 발생한 시각을 우선해 정했습니다. 최대 시청 위치는 이전보다 더 멀리 재생한 경우에만 바꿨습니다.</p>
    <h3>같은 기록이 두 번 오면</h3>
    <p>발행처와 이벤트 ID를 한 쌍으로 묶어 중복을 확인했습니다. SQL Server에서 해당 키 범위에 잠금을 걸고 시청 이력과 진행 상태를 한 트랜잭션에서 갱신했습니다.</p>
    <p>같은 이벤트를 동시에 보내도 한 번만 반영됐습니다. 발행처와 이벤트 ID가 같은데 내용이 다르면 <strong>HTTP 409</strong>로 거절했습니다.</p>
  </div>
</section>
<section class="split" id="evidence">
  <h2>기존 시스템의 조회 권한</h2>
  <div>
    <p>기존 Classic ASP 화면에서 진행 상태를 조회할 때 PHP API의 갱신 규칙을 건너뛰고 데이터를 바꿀 수 없도록, 조회 전용 SQL 계정을 만들었습니다.</p>
    <p>강의 진행 테이블에서 조회(SELECT)는 허용하고 추가, 변경, 삭제는 거부하도록 설정한 뒤 실제 계정 권한을 확인했습니다. 로컬 Windows IIS에서도 정상 조회(200), 잘못된 입력(400), 기록이 없는 경우(404)의 응답을 대조했습니다.</p>
  </div>
</section>
<section class="split" id="architecture">
  <h2>시스템 구조</h2>
  ${photo('project-edusync-system-architecture.svg','시청 이벤트를 처리하는 PHP API와 SQL Server, Classic ASP 조회 경로')}
</section>`
