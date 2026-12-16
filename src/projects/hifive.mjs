import { gallery } from '../layout.mjs'

const { photo, slides } = gallery()
export { slides }

// V5 OCR 검증 기록. 한 이미지가 여러 조건에 해당할 수 있다.
const ocrConditions = [
  ['이동 중 흐림', 59, 62],
  ['작은 번호판', 61, 63],
  ['기울어짐', 157, 161],
  ['일부 잘림', 242, 247],
  ['야간', 90, 91]
]

function accuracyRow([condition, correct, total]) {
  const accuracy = correct / total * 100
  const position = (accuracy - 95) / 5 * 100
  return `<tr>
    <th scope="row">${condition}</th>
    <td>${correct}/${total}</td>
    <td aria-hidden="true"><svg width="100%" height="12"><line x2="100%" y1="6" y2="6" stroke="var(--rule)"/><circle cx="${position}%" cy="6" r="4" fill="var(--accent)"/></svg></td>
    <td><b>${accuracy.toFixed(2)}%</b></td>
  </tr>`
}

export const intro = `
  <p class="lead">현장에 설치한 Jetson 장비가 번호판을 읽고 관제 서버로 통행 기록을 보내는 시스템입니다.</p>
  <p>다섯 명이 참여한 프로젝트에서 팀장을 맡았습니다. 번호판을 찾는 YOLO와 문자를 읽는 <span class="term">CRNN-OCR</span>은 팀원들과 함께 개발했고, 저도 두 모델을 직접 학습하고 시험했습니다.</p>
  <p>저는 Jetson에서 실시간으로 번호판을 읽을 수 있도록 추론 환경을 구성하고, 통행 기록을 받는 WebTransport 서버와 LTE 예비망을 구축했습니다.</p>`

export const caption = '두 차로의 영상과 통행 기록입니다. 화면의 ‘v8.1’은 고정 문구이며 최종 모델은 YOLO11s입니다.'

export const body = `
<section class="split" id="demonstrations">
  <h2>유선을 끊은 뒤에도 기록이 도착했을까?</h2>
  <div>
    <p class="lead">에스트래픽 본사 시연에서 유선 연결을 끊었을 때, <strong>장애 감지부터 LTE 전환까지 0.84초</strong>가 걸렸습니다. 서버에서 예비망을 거쳐 들어온 통행 기록을 확인했습니다.</p>
    <div id="demo-network">${photo('hifive-demo-network-screen.png','유선과 LTE 사이의 전환 시간을 표시한 발표 화면','망 전환 기록: <span class="term">유선 → LTE 0.84초</span>, <span class="term">LTE → 유선 0.17초</span>', {
      preview: 'hifive-demo-network-screen.jpg', focus: [0.314, 0.70]
    })}</div>
    <p>장치가 기록을 보냈더라도 응답을 받기 전에 연결이 끊기면 같은 기록을 다시 보낼 수 있습니다. 이때 백엔드는 이벤트 ID로 이미 저장한 기록인지 확인합니다.</p>
    <p>제가 만든 수신 서버는 새로 저장한 기록이든 이미 처리한 기록이든 <b>ACK</b>로 응답해 장치가 재전송을 멈추도록 했습니다. 일시적인 오류에는 RETRY로 재전송을 요청하고, 잘못된 요청은 REJECT로 거절했습니다.</p>
  </div>
</section>
<section class="split" id="phase1">
  <h2>1차 스마트 톨링<small>2026.04.27 – 06.01</small></h2>
  <div>
    <h3>이미지 3,000장 전송 시험</h3>
    <p>유선망에서 지연을 5ms, 손실률을 <span class="term">3%로</span> 설정했습니다. 같은 이미지 3,000장을 모두 보내는 데 MQTT QoS 1은 <b>63.35초</b>, WebTransport는 <strong>8.44초</strong>가 걸렸습니다.</p>
    <p>LTE 환경을 가정해 지연을 300ms, 손실률을 <span class="term">20%로</span> 설정했습니다. 이때 스트림 8개를 사용한 WebTransport는 MQTT QoS 1보다 전체 전송 시간이 약 12% 짧았지만 평균 지연은 더 길었습니다.</p>
    ${photo('hifive-transport-comparison.png','유선망과 LTE 모의 조건에서 이미지 3,000장을 보낸 결과','MQTT와 WebTransport로 이미지 3,000장을 보낼 때의 초당 처리량과 전체 전송 시간을 비교한 발표 자료입니다.')}
    <h3>통행 기록 전송과 중복 저장 방지</h3>
    <p>Jetson에서 번호판 판독 결과와 차로 정보 등을 Protobuf 형식으로 묶어 WebTransport로 보냈습니다. 관제 영상은 별도 경로로 전송했습니다.</p>
    <p>수신 서버가 처리 결과에 맞게 응답하는지 확인했습니다. 같은 이벤트 ID로 통행 기록을 다시 보내도 <b class="term">DB에는 한 건만 저장됐습니다.</b></p>
  </div>
</section>
<section class="split" id="model-validation">
  <h2>번호판 인식 모델 검증<small>1차 스마트 톨링</small></h2>
  <div>
    <p class="lead">영상에서 번호판을 찾는 단계와 번호판의 문자를 읽는 단계를 나눠 검증했습니다.</p>
    <p>팀은 AI Hub의 교통 분야 이미지 9만 장과 에스트래픽에서 추가로 받은 차량 사진 3만 장을 활용해 학습 데이터를 구성했습니다.</p>
    <h3>번호판 검출 모델 선정</h3>
    <p>저는 YOLOv8, YOLO11, YOLO26을 각각 학습하고 팀원들과 검증 결과를 비교했습니다.</p>
    <p>실제 주행 영상에서는 YOLO11s가 YOLO26s보다 움직이는 차량의 번호판을 덜 놓쳤고, 연속된 프레임에서도 같은 번호판을 더 안정적으로 검출했습니다. 팀은 이 결과를 바탕으로 <strong>YOLO11s</strong>를 최종 선택했습니다.</p>
    <h3>조건별 문자 인식 정확도</h3>
    <p>국내 일반 차량의 한 줄 번호판을 대상으로 실제 사진과 합성 이미지를 함께 사용했으며, 학습 단계에 따라 합성 이미지의 비율과 데이터 증강 강도를 조절했습니다.</p>
    <p>팀은 기울어진 번호판을 보정하는 STN과 글자를 구별하는 데 필요한 특징을 강조하는 CBAM을 적용했습니다.</p>
    <p>번호판 영역만 잘라낸 이미지로 V5 OCR을 검증한 결과, 판독 정확도는 <strong>98.70%</strong>였습니다.<br> 판독하기 어려운 사진은 따로 모아 촬영 조건별로 정확도를 비교했습니다.</p>
    <table class="numeric ocr-scores">
      <caption>V5 OCR의 촬영 조건별 정확도. 한 사진에 여러 조건이 겹칠 수 있습니다.</caption>
      <thead><tr>
        <th scope="col">촬영 조건</th><th scope="col">정답/전체(장)</th>
        <th aria-hidden="true"><span>95%</span><span>100%</span></th><th scope="col">정확도</th>
      </tr></thead>
      <tbody>${ocrConditions.map(accuracyRow).join('')}</tbody>
    </table>
  </div>
</section>
<section class="split" id="preprocessing">
  <h2>OCR 전처리 비교</h2>
  <div>
    <p class="lead">번호판 주변의 여백을 줄이면 문자를 더 정확하게 읽을 수 있을까요?</p>
    <h3>2026년 5월 3일, 초기 OCR 시험</h3>
    <p>V5 OCR을 검증하기 전, 팀은 번호판 이미지 <b>57,944장</b>으로 판독 시험을 진행했습니다. 두 번째 시험에서는 번호판 주변의 여백을 줄인 뒤 이미지 크기와 글자 위치 등을 기준으로 <b>30,563장</b>을 골라 다시 판독했습니다.</p>
    <h3>2026년 12월, 두 시험 기록 재분석</h3>
    <p>같은 OCR 모델과 설정으로 진행한 두 시험에서 파일명과 정답이 모두 일치하는 30,563장의 판독 결과를 비교했습니다.</p>
    <p>번호 전체가 정답과 일치한 비율은 첫 시험 <b>68.52%</b>에서 두 번째 시험 <b>73.74%</b>로 <strong>5.22%p</strong> 높아졌습니다. 처음에 틀렸다가 두 번째에 맞힌 경우가 <b>4,886건</b>이었고, 반대로 맞혔다가 틀린 경우도 <b>3,290건</b>이었습니다.</p>
    <table class="numeric crop-scores">
      <caption>다시 잘라낸 이미지의 가로세로 비율에 따른 판독 일치율</caption>
      <thead><tr><th scope="col">가로 ÷ 세로</th><th scope="col">이미지 수</th><th scope="col">첫 시험</th><th scope="col">두 번째 시험</th></tr></thead>
      <tbody>
        <tr><th scope="row">4.5 미만</th><td>27,998장</td><td>68.59%</td><td>77.72%</td></tr>
        <tr><th scope="row">4.5 이상</th><td>2,565장</td><td>67.72%</td><td>30.29%</td></tr>
      </tbody>
    </table>
    <p>다시 자른 이미지의 가로 길이가 세로의 4.5배 이상인 경우에는 오히려 일치율이 떨어졌습니다.<br> 가로세로 비율 4.5배는 12월에 두 시험의 판독 결과를 다시 분석하면서 정한 기준입니다.</p>
  </div>
</section>
<section class="split" id="evidence">
  <h2>차량 통과 시연<small>1차 스마트 톨링</small></h2>
  <div>
    <h3>차량 식별과 통과 판정 기준</h3>
    <p>번호판은 차량을 식별하는 데 썼고, 정해 둔 구역을 통과했는지는 GPS 좌표로 판단했습니다. 기획 단계부터 한국형 위성항법시스템(KPS)과의 연동을 고려했지만, 실제 시연에는 GPS를 썼습니다.</p>
    <div id="demo-gps" class="row">
      ${photo('hifive-demo-gps.jpg','에스트래픽 본사 발표에서 GPS를 수신하는 화면')}
      <div><h4>GPS 수신</h4><p>시연용 RC카에 실은 단말이 GPS 좌표를 보내면, 서버는 해당 좌표가 네 지점으로 설정한 구역(지오펜스) 안에 있는지를 기준으로 통과 여부를 판단했습니다.</p></div>
    </div>
    <div id="demo-ocr" class="row">
      ${photo('hifive-demo-ocr.png','번호판 뒷자리와 판독 결과 뒷자리를 가린 본사 발표 화면')}
      <div><h4>번호판 판독</h4><p>두 차로를 한 화면에 담아도 번호판이 작아지지 않도록 팀원들과 각 영상에서 필요한 부분만 잘라 위아래로 붙였습니다. 여러 프레임에서 읽은 번호를 비교해 대표값을 골랐고, 시연에서는 실제 차량 번호와 일치했습니다.</p></div>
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
    <p class="lead">번호판 인식률이 잠깐 떨어졌다가 회복한 경우와 계속해서 조금씩 낮아지는 경우를 어떻게 구분할까요?</p>
    <p>1차에서 번호판을 읽는 시스템을 만든 뒤, 2차에서는 인식 품질이 떨어지는 카메라를 찾아내는 기능을 개발했습니다.</p>
    <p>저는 Spring Boot에서 예지보전 API와 DB를 연동하고, 카메라별 분석 결과가 제대로 저장되는지 확인했습니다. FastAPI 분석 기능과 이메일 알림은 팀원과 함께 연결했습니다.</p>
    ${photo('project-hifive-pdm.png','전후방 카메라별 인식 품질과 권장 조치가 나오는 화면','카메라별 점수와 등급을 미리 설정한 시연 화면입니다. 왼쪽 아래 카메라는 93.8점인데도 ‘주의’로 표시됩니다.', {
      focus: [0.34, 0.85, 0.45, 0.31]
    })}
    <h3>세 가지 방식을 함께 쓴 이유</h3>
    <p>인식률이 기준치 아래로 떨어져야만 경고를 보낸다면, 정상 범위 안에서 서서히 나빠지는 징후를 놓칠 수 있습니다. 팀은 카메라와 차로별로 판독 결과를 10분 단위로 모아 세 가지 방식으로 분석했습니다.</p>
    <table>
      <caption>카메라 인식 품질 평가 기준과 가중치</caption>
      <thead><tr><th scope="col">점검 대상</th><th scope="col">판단 방식</th><th scope="col">가중치</th></tr></thead>
      <tbody>
        <tr><th scope="row">순간 이상</th><td>규칙 기반</td><td>40%</td></tr>
        <tr><th scope="row">복합 지표 이상</th><td>Isolation Forest</td><td>30%</td></tr>
        <tr><th scope="row">지속적인 품질 저하</th><td>LSTM-AE</td><td>30%</td></tr>
      </tbody>
    </table>
    <p><b>규칙 기반 판정</b>에서는 한 구간의 인식률이 80% 미만이거나 누락률이 10%를 넘으면 해당 지표를 점검 사유로 기록했습니다.</p>
    <p><b>Isolation Forest</b>는 같은 카메라와 차로에서 수집한 최근 최대 48개 구간을 비교 기준으로 삼았습니다. OCR 신뢰도와 번호판 누락률이 각각 정상 범위에 있어도 두 값의 조합이 평소와 다르면 점검 후보로 봤습니다.</p>
    <p><b>LSTM-AE</b>는 기본 설정에서 연속된 6개 구간을 묶어 분석했습니다. 모델이 입력값을 복원할 때 생기는 오차와 평균 품질의 변화를 함께 살펴 성능 저하가 이어지는지 판단했습니다.</p>
    <h3>93.8점인데 왜 ‘주의’일까?</h3>
    <p>종합 점수는 세 가지 방식으로 매긴 점수를 가중평균해 계산했습니다. 한 모델의 경고가 평균에 묻히지 않도록 종합 점수에 따른 등급과 개별 모델의 등급 중 <b>위험도가 가장 높은 등급</b>을 표시했습니다.</p>
    <p>시연에서는 전방 카메라(<span class="term">CAM-F-02</span>)의 지표 조합이 평소와 달라 Isolation Forest만 경고를 내는 상황을 설정했습니다. 종합 점수는 93.8점으로 정상 범위지만 화면에는 <b>‘주의’</b>가 표시됩니다.</p>
    <p>후방 카메라 두 대에는 서로 다른 시나리오를 적용해 관제 화면과 알림을 확인했습니다. 인식률이 급락한 경우에는 규칙 기반 판정이 ‘위험’, <span class="term">LSTM-AE</span>는 ‘정상’이었습니다. 서서히 낮아진 경우에는 <span class="term">LSTM-AE</span>만 ‘주의’였습니다.</p>
    <h3>합성 데이터로 비교한 후보 모델</h3>
    <p>팀은 두 차로에서 90일간 10분마다 판독 결과를 모은다고 가정해 합성 데이터 25,920건을 만들었습니다. 첫 시험에서 Isolation Forest와 <span class="term">LSTM-AE</span>는 이상 구간을 모두 찾아냈지만 정상 구간에도 자주 경고를 보냈습니다.</p>
    <p>평가 기준을 점검하는 과정에서 <b class="term">데이터 누수 가능성</b>도 드러났습니다. 모델이 카메라 상태 점수만으로도 정답을 맞힐 수 있어, 팀은 이 점수를 입력에서 빼고 다시 평가했습니다.</p>
    <details class="model-tests">
      <summary>시험 결과와 오탐 방지 조건</summary>
      <p>아래 수치는 <b>개별 후보 모델의 시험 결과</b>이며, 세 가지 방식을 결합한 최종 시스템의 성능은 아닙니다.</p>
      <table class="numeric">
        <caption>후보 모델별 첫 시험 결과</caption>
        <thead><tr><th scope="col">모델</th><th scope="col">정밀도</th><th scope="col">재현율</th><th scope="col">F1</th></tr></thead>
        <tbody>
          <tr><th scope="row">Isolation Forest</th><td>0.56%</td><td>100%</td><td>0.0112</td></tr>
          <tr><th scope="row">XGBoost</th><td>100%</td><td>75%</td><td>0.8571</td></tr>
          <tr><th scope="row">LSTM-AE</th><td>6.79%</td><td>100%</td><td>0.1272</td></tr>
        </tbody>
      </table>
      <p>재평가에서는 시나리오에 따라 정상과 이상을 다시 구분했습니다. 예를 들어 카메라 성능이 떨어진 구간은 이상으로, 정비 후 회복한 구간은 정상으로 분류했습니다.</p>
      <p>XGBoost와 <span class="term">LSTM-AE</span>를 재평가할 때는 데이터를 시간순으로 나눠 <span class="term">처음 70%는 학습에,</span> <span class="term">다음 15%는 검증에,</span> <span class="term">마지막 15%는 시험에 썼습니다.</span></p>
      <table class="numeric">
        <caption>시나리오를 기준으로 재평가한 결과</caption>
        <thead><tr><th scope="col">모델</th><th scope="col">정밀도</th><th scope="col">재현율</th><th scope="col">F1</th></tr></thead>
        <tbody>
          <tr><th scope="row">XGBoost</th><td>100%</td><td>98.87%</td><td>0.9943</td></tr>
          <tr><th scope="row">LSTM-AE</th><td>60.31%</td><td>80.42%</td><td>0.6893</td></tr>
        </tbody>
      </table>
      <p>XGBoost는 성능 비교에만 사용했습니다. 품질 진단에서는 순간적인 이상부터 장기적인 성능 저하까지 구분하기 위해 <span class="term">규칙 기반 판정과</span> Isolation Forest, <span class="term">LSTM-AE</span>를 함께 적용했습니다.</p>
      <p class="note">두 시험은 정상과 이상을 구분한 기준이 달라 점수를 직접 비교하기 어렵습니다.</p>
      <h4>오탐을 줄이기 위한 추가 조건</h4>
      <p>Isolation Forest가 찾아낸 이상 구간은 우선 점검 후보로 분류했습니다. 이후 OCR 신뢰도와 인식 성공률, 누락률 등 실제 품질 지표가 모두 정상 기준을 충족하면 최종 경고 대상에서 제외했습니다.</p>
      <p><span class="term">LSTM-AE</span>는 일시적인 품질 변동을 장기적인 성능 저하로 판단하지 않도록,<br> 분석 구간의 60% 이상에서 품질 문제가 나타날 때만 이상으로 판정했습니다.</p>
    </details>
  </div>
</section>
<section class="split" id="architecture">
  <h2>시스템 구조</h2>
  ${photo('project-hifive-system-architecture.png','현장 장치부터 통행 기록 저장과 카메라 품질 진단까지의 시스템 구성','현장 장치에서 보낸 통행 기록을 관제 서버에 저장하고, 번호판 인식 품질을 분석하는 과정입니다.')}
</section>`
