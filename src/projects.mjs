export const projects = [
  {
    id: 'hifive', name: 'HI-FIVE 스마트 톨링', role: '교육 과정 팀 프로젝트(에스트래픽 연계) / 팀장',
    period: '2026.04.27 – 06.30', cover: 'project-hifive-dashboard.png',
    preview: 'project-hifive-dashboard.webp',
    alt: '두 차로를 비추는 카메라와 통행 기록을 한 화면에 표시한 HI-FIVE 관제 화면',
    summary: '차량 번호판을 읽어 통행을 기록하는 시스템입니다. 팀원들과 번호판 인식 모델을 학습하고, 통행 기록을 받는 서버와 LTE 예비망을 구축했습니다.',
    homeSummary: '차량 번호판을 읽어 통행을 기록하는 시스템입니다. 번호판 인식 모델은 팀원들과 함께 학습했고, 통행 기록을 받는 서버와 LTE 예비망은 제가 구축했습니다.',
    result: '유선 장애를 감지한 뒤 <span class="term"><strong>0.84초</strong> 만에 LTE로 전환됐고,</span> <span class="term">통행 기록도 서버에 도착했습니다.</span>',
    extraProof: { anchor: 'model-validation', label: '모델 검증 결과' },
    tech: 'Python, aioquic, WebTransport, Protobuf, FastAPI, Spring Boot, PostgreSQL, Jetson Orin Nano, YOLO, <span class="term">CRNN-OCR</span>, TensorRT',
    repo: 'straffic_hi-five-1st-project',
    links: [['demonstrations','망 전환 기록'], ['phase1','전송 방식과 통행 기록'], ['model-validation','모델 검증 결과'], ['preprocessing','OCR 전처리 비교'], ['evidence','차량 통과 시연'], ['phase2','2차 품질 진단과 모델 평가'], ['architecture','시스템 구조']]
  },
  {
    id: 'neo', name: 'NEO 교통관제', role: '개인 프로젝트',
    period: '2026.06 – 07 / 11월 개선', cover: 'project-neo-v2-dashboard.jpg',
    alt: '차로 차단과 영상 장애가 겹친 터널의 관제 화면. 현장 영상과 대응 권고를 함께 표시했다.',
    summary: 'CCTV 경보와 교통 흐름을 함께 분석해 관제자에게 대응 방법을 제안하는 시스템입니다.',
    result: '우회로에 여유가 있을 때는 <strong>우회 안내 승인</strong>을 요청했고, 우회로까지 혼잡할 때는 교통 상황 재검토를 권했습니다.',
    tech: 'Python, FastAPI, 규칙 추론 엔진(C/C++), Neo4j, Qdrant, Amazon Bedrock, Vue 3, Docker, AWS EC2',
    repo: 'NEO-Intelligent-ITS-Operator',
    links: [['verification','상황별 판단'], ['decisions','판단 근거'], ['evidence','사건 이력'], ['architecture','시스템 구조']]
  },
  {
    id: 'astra', name: 'ASTRA 게임 운영 서버', role: '개인 프로젝트',
    period: '2026.07.06 – 07.13 / 08.02 보강', cover: 'project-astra-audit-log.png',
    alt: '보상 우편 생성, 재화 지급, 콘텐츠 배포 기록이 나오는 ASTRA 관리자 화면',
    summary: '잘못 배포한 버전을 되돌리고, 영향을 받은 플레이어에게만 보상을 보내는 서버입니다.',
    result: '두 번 청구해도 보상은 <strong>한 번만</strong> 지급됐습니다.',
    extraProof: {
      result: '후속 작업을 맡은 Worker를 강제로 종료한 뒤 같은 작업을 다시 보내도 처리 기록은 <strong>한 건</strong>이었습니다.',
      anchor: 'verification', label: '장애 복구 시험'
    },
    tech: 'C#, .NET 10, Microsoft Orleans, PostgreSQL, Redis, Blazor, OpenTelemetry',
    repo: 'ASTRA-LiveOps-Server',
    links: [['reward-reclaim-result','보상 재청구 시험'], ['decisions','배포 복구와 보상'], ['verification','장애 시험'], ['architecture','시스템 구조']]
  },
  {
    id: 'edusync', name: 'EduSync 강의 이어보기', role: '개인 프로젝트',
    period: '2026.07.20 – 07.26 / 08.02 보강', cover: 'edusync-api-cover.png',
    alt: '시청 기록을 보내고 강의 진행 상태를 조회하는 EduSync API 문서',
    summary: '늦게 도착한 시청 기록이 이어보기 위치를 덮어쓰지 않도록 API를 설계했습니다. 같은 기록을 동시에 보내도 한 번만 저장됐습니다.',
    tech: 'PHP 8.3, Slim 4, SQL Server 2022, Classic ASP, IIS 10, Docker',
    repo: 'edusync-learning-api',
    links: [['verification','시청 기록 비교'], ['decisions','저장 기준'], ['evidence','조회 권한'], ['architecture','시스템 구조']]
  },
  {
    id: 'furniture', name: '가구 쇼핑몰', role: '팀 프로젝트 / 팀장',
    period: '2026.03.14 – 04.12', cover: 'project-furniture-home.jpg',
    alt: '가구를 종류별로 탐색하는 쇼핑몰 홈',
    summary: '상품 옵션 선택부터 주문까지 구매 화면을 구현하고 팀의 최종 점검을 맡았습니다.',
    tech: 'Vue 3, Pinia, Axios, Spring Boot, Spring Security, PostgreSQL',
    repo: 'teamweb02', links: [['decisions','구매 화면'], ['evidence','주문과 권한 확인']]
  },
  {
    id: 'incheon', name: '인천 문화관광 서비스', role: '팀 프로젝트 / 팀장',
    period: '2026.02.09 – 03.13', cover: 'project-incheon-home.jpg',
    alt: '관광지와 테마 여행을 찾는 인천 문화관광 서비스 홈',
    summary: '지역별 목록과 테마별 목록을 오가는 공통 메뉴를 설계하고 관광지 목록을 구현했습니다.',
    tech: 'HTML, CSS, JavaScript, Thymeleaf, Spring Boot, PostgreSQL',
    repo: 'teamweb01', links: [['decisions','관광지 탐색'], ['evidence','회원 기능 점검']]
  }
]
