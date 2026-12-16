import { gallery } from '../layout.mjs'

const { photo, slides } = gallery()
export { slides }

export const intro = `
  <p class="lead">고객이 가구 옵션을 골라 주문하고 관리자가 주문과 재고를 처리하는 쇼핑몰입니다.</p>
  <p>두 명이 함께 개발했고, 팀장인 저는 상품 선택부터 주문서까지의 구매 화면을 Vue로 구현하고 최종 점검도 맡았습니다. 팀원은 서버와 데이터베이스를 설계하고 구현했습니다.</p>`
export const caption = '가구 종류와 추천 상품을 살펴볼 수 있는 쇼핑몰 첫 화면입니다.'

export const body = `
<section class="split" id="decisions">
  <h2>주문서에 담길 상품</h2>
  <div>
    <p class="lead">장바구니에 의자가 있어도 책상 상세 화면에서 ‘바로구매’를 누르면 주문서에는 책상만 담겨야 합니다.</p>
    <p>주문서를 두 개 만드는 대신, 구매 경로에 따라 주문서로 넘길 상품을 구분했습니다. 장바구니에서 주문할 때는 고객이 체크한 상품만 넘기고, 바로 구매할 때는 방금 선택한 옵션과 수량을 넘겼습니다.</p>
    <div class="pair">
      ${photo('project-furniture-category.jpg','가구 종류별로 상품을 살펴보는 목록 화면','상품 목록')}
      ${photo('project-furniture-detail.jpg','책상 옵션과 수량을 정하는 상품 상세 화면','상품 선택과 바로구매')}
    </div>
    ${photo('project-furniture-checkout.jpg','배송 정보와 결제할 상품을 확인하는 고객 주문서','별도 주문 예시입니다. 장바구니에 상품이 남아 있지만 주문서에는 소파 한 개만 담겼습니다.')}
  </div>
</section>
<section class="split" id="evidence">
  <h2>고객 주문부터 관리자 처리까지</h2>
  <div>
    <p>고객 화면에서 주문을 마친 뒤 관리자 계정으로 바꿔 방금 들어온 주문을 찾고 처리할 수 있는지 확인했습니다.</p>
    <p>저는 사용자 권한에 따라 화면에 표시할 메뉴를 구분했습니다.<br>일반 회원으로 로그인한 뒤 관리자 페이지 주소를 직접 입력하자 접근 차단 화면이 나타났습니다.</p>
    ${photo('project-furniture-admin.jpg','주문과 재고 현황을 보여 주는 관리자 대시보드','관리자가 전체 주문 현황을 확인하는 화면입니다.')}
    <p>구매 경로별 상품 구성과 비회원, 회원, 관리자가 접근할 수 있는 메뉴 등을 실제 브라우저에서 점검했습니다. 팀이 정한 <strong>시나리오 59건을 모두 통과</strong>했습니다.</p>
  </div>
</section>`
