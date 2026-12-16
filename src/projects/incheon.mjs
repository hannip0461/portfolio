import { gallery, external } from '../layout.mjs'

const { photo, slides } = gallery()
export { slides }

export const intro = `
  <p class="lead">인천에서 가 볼 곳을 지역이나 테마별로 찾고, 다녀온 뒤에는 여행 후기를 나누는 사이트입니다.</p>
  <p>세 명이 참여한 팀에서 팀장을 맡았습니다. 어느 페이지에서든 관심 있는 주제로 옮겨 갈 수 있도록 공통 메뉴를 설계하고, 관광지 목록을 HTML과 CSS로 구현했습니다.</p>`
export const caption = '지역과 테마를 고를 수 있는 인천 문화관광 홈입니다.'
export const more = external('https://teamweb802.github.io/teamweb01/','관광 화면 미리보기 (PC 권장)')

export const body = `
<section class="split" id="decisions">
  <h2>여행 코스를 찾는 과정</h2>
  <div>
    <p class="lead">갈 곳을 정한 다음에는 근처에서 무엇을 먹을지, 그날 볼 만한 행사가 있는지도 궁금해집니다.</p>
    <p>지역별 목록과 테마별 목록을 오갈 수 있도록 모든 목록 상단에 같은 메뉴를 뒀습니다. 휴양지를 둘러보다가도 홈으로 돌아가지 않고 음식과 행사 정보를 찾아볼 수 있습니다.</p>
    ${photo('project-incheon-leisure.jpg','섬과 산림욕장 등 인천의 휴양관광 목록','‘테마여행’에서 휴양관광을 선택한 화면입니다.')}
    <div class="pair">
      ${photo('project-incheon-food-overview.jpg','인천의 맛과 추천 식당','지역 음식과 추천 식당')}
      ${photo('project-incheon-events.jpg','인천에서 열리는 문화행사 안내','문화행사 정보')}
    </div>
  </div>
</section>
<section class="split" id="evidence">
  <h2>관광 정보와 여행 후기</h2>
  <div>
    <p>비회원으로 관광지를 찾아본 뒤 회원으로 가입해 여행 후기를 작성했습니다. 이어서 회원과 관리자 계정으로 각각 로그인해 접근할 수 있는 메뉴를 확인했습니다.</p>
    <p class="note">아래 미리보기에서는 관광 화면만 둘러볼 수 있습니다. 로그인과 후기 작성은 팀 개발 환경에서 확인했습니다.</p>
  </div>
</section>`
