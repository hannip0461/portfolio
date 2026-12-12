import { photo } from '../layout.mjs'

export const intro = `
  <p class="lead">현장에 설치한 Jetson 장비가 번호판을 읽고 관제 서버로 통행 기록을 보내는 시스템입니다.</p>
  <p>다섯 명이 한 팀으로 참여했습니다. 저는 팀장으로서 통행 기록을 받는 수신 서버를 개발하고 LTE 예비망을 구성했습니다. 번호판 인식은 팀원들과 함께 맡았습니다.</p>`

export const caption = '두 차로의 영상과 서버에 들어온 최근 통행 기록입니다.'

export const body = `
<section class="split" id="demonstrations">
  <h2>유선을 끊은 뒤에도 기록이 도착했을까?</h2>
  <div>
    <p class="lead">에스트래픽 본사 시연에서 유선 연결을 끊자 <strong>0.84초 만에 LTE로 전환</strong>됐습니다. 서버에서 예비망을 거쳐 들어온 통행 기록을 확인했습니다.</p>
    <div id="demo-network">${photo('hifive-demo-network-screen.jpg','유선과 LTE 사이의 전환 시간을 표시한 발표 화면','망 전환 기록: <span class="term">유선 → LTE 0.84초</span>, <span class="term">LTE → 유선 0.17초</span>')}</div>
    <p>장치가 기록을 보냈더라도 응답을 받기 전에 연결이 끊기면 같은 기록을 다시 보낼 수 있습니다. 이때 백엔드는 이벤트 ID로 이미 저장한 기록인지 확인합니다.</p>
    <p>제가 만든 수신 서버는 새로 저장한 기록과 이미 저장한 기록에 모두 <b>ACK</b>로 답합니다. 장치는 이 응답을 받으면 재전송을 멈춥니다. 일시적인 오류에는 RETRY로 재전송을 요청하고 잘못된 요청은 REJECT로 거절합니다.</p>
  </div>
</section>
<section class="split" id="phase1">
  <h2>1차 스마트 톨링<small>2026.04.27 – 06.01</small></h2>
  <div>
    <h3>전송 방식을 고른 기준</h3>
    <p>같은 이미지 3,000장을 두 방식으로 보내 전송 시간을 비교했습니다. 지연 5ms, 손실률 3%로 설정한 유선망에서 MQTT QoS 1은 <b>63.35초</b>, WebTransport는 <strong>8.44초</strong>가 걸렸습니다.</p>
    ${photo('hifive-transport-comparison.png','유선망과 LTE 조건에서 측정한 초당 전송량과 총 전송 시간','망 전환 시연과 별도로 진행한 전송 시험입니다. 발표 자료에서는 시간을 소수 첫째 자리까지 표시했습니다.')}
    <p>이 결과를 바탕으로 WebTransport를 택했습니다. 실제 통행을 기록할 때는 Jetson에서 번호판을 판독하고 결과를 Protobuf 형식으로 전송했습니다. 관제 영상은 별도 경로로 보냈습니다.</p>
    <h3 id="evidence">번호판 판독과 차량 통과를 구분한 이유</h3>
    <p>번호판은 차량을 식별하는 데 썼고, 정해 둔 구역을 통과했는지는 GPS 좌표로 판단했습니다. 기획 단계부터 한국형 위성항법시스템(KPS)과의 연동을 고려했지만, 실제 시연에는 GPS를 썼습니다.</p>
    <div id="demo-gps" class="row">
      ${photo('hifive-demo-gps.jpg','에스트래픽 본사 발표에서 GPS를 수신하는 화면')}
      <div><h4>GPS 수신</h4><p>시연용 RC카에 실은 단말이 좌표를 보냈습니다. 서버는 네 지점으로 정한 구역(지오펜스) 안에 좌표가 있으면 통과로 판정했습니다.</p></div>
    </div>
    <div id="demo-ocr" class="row">
      ${photo('hifive-demo-ocr.png','번호판 뒷자리와 판독 결과 뒷자리를 가린 본사 발표 화면')}
      <div><h4>번호판 판독</h4><p>두 차로에서 필요한 영역만 잘라 번호판 크기를 유지하고, 여러 프레임의 판독 결과를 비교해 대표값을 골랐습니다. 이 장면에서는 실제 번호와 일치했습니다.</p></div>
    </div>
    <div id="demo-passage" class="row">
      ${photo('hifive-demo-passage.png','별도 관제 시연에서 통과 시각과 판정이 기록된 세 건')}
      <div><h4>통행 기록 확인</h4><p>본사 발표와는 별도로 진행한 관제 시연입니다. 세 건 모두 GPS 판정은 ‘정상’, 결제 판정은 ‘정상 통과’였습니다.</p></div>
    </div>
  </div>
</section>
<section class="split" id="phase2">
  <h2>2차 카메라 품질 진단<small>2026.06.04 – 06.30</small></h2>
  <div>
    <p class="lead">한 번 흐려진 영상과 몇 시간에 걸쳐 인식률이 떨어지는 카메라를 같은 기준으로 점검해야 할까요?</p>
    <p>팀은 카메라와 차로별로 판독 결과를 10분 단위로 모았습니다. 저는 Spring Boot에서 예지보전 API와 DB를 연동하고, 카메라별 분석 결과가 제대로 저장되는지 확인했습니다. FastAPI 분석 기능과 이메일 알림은 팀원과 함께 연결했습니다.</p>
    ${photo('project-hifive-pdm.png','전후방 카메라별 인식 품질과 권장 조치가 나오는 화면','카메라별 품질을 비교하고 점검이 필요한 차로를 확인합니다.')}
    <h3>한 가지 기준으로 놓치는 변화</h3>
    <p>시험에서 인식률이 한 번 급락했을 때는 기준값을 벗어나 ‘위험’이었지만, 연속된 구간을 보는 <span class="term">LSTM-AE</span>는 ‘정상’으로 봤습니다. 반대로 품질이 서서히 떨어진 경우에는 기준값을 넘지 않았는데도 <span class="term">LSTM-AE</span>가 ‘주의’로 표시했습니다.</p>
    <p>여기에 여러 지표가 평소와 다른 조합으로 나타나는지 살피는 Isolation Forest를 더했습니다. 각 지표가 기준 안에 있어도 OCR 신뢰도와 번호판 누락률의 조합이 드물면 점검 후보가 됩니다.</p>
    <p class="note">정해진 시나리오로 품질 저하를 재현해 관제 화면과 알림을 확인한 개념 검증입니다. 실제 고장 시점을 예측하는 성능은 측정하지 않았습니다.</p>
  </div>
</section>
<section class="split" id="architecture">
  <h2>시스템 구조</h2>
  ${photo('project-hifive-system-architecture.png','현장 장치부터 통행 기록 저장과 카메라 품질 진단까지의 시스템 구성','현장 장치에서 보낸 통행 기록을 관제 서버에 저장하고, 번호판 인식 품질을 분석하는 과정입니다.')}
</section>`
