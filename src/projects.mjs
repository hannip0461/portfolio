export const projects = [
  {
    id: 'hifive', name: 'HI-FIVE 스마트 톨링', role: '에스트래픽 연계 팀 프로젝트 / 팀장',
    period: '2026.04.27 – 06.30', cover: 'project-hifive-dashboard.png',
    alt: '두 차로를 비추는 카메라와 통행 기록을 한 화면에 표시한 HI-FIVE 관제 화면',
    summary: '통행 기록을 받는 서버와 LTE 예비망을 구축하고 에스트래픽 본사에서 시연했습니다. <strong>유선을 끊자 0.84초 만에 LTE로 전환됐습니다.</strong>',
    tech: 'WebTransport, Protobuf, Spring Boot, PostgreSQL, Jetson Orin Nano, TensorRT',
    repo: 'straffic_hi-five-1st-project',
    links: [['demonstrations','망 전환 시연'], ['phase1','통행 기록 전송'], ['phase2','카메라 품질 진단'], ['architecture','시스템 구조']]
  },
  {
    id: 'neo', name: 'NEO 교통관제', role: '개인 프로젝트',
    period: '2026.06 – 07 / 11월 개선', cover: 'project-neo-v2-dashboard.jpg',
    alt: '차로 차단과 영상 장애가 겹친 터널의 관제 화면. 현장 영상과 대응 권고를 함께 표시했다.',
    summary: 'CCTV 경보와 교통 흐름을 조합해 우회 안내가 필요한지 판단하는 규칙을 만들었습니다. <strong>시연 5건 중 1건만 관제자에게 승인을 요청했습니다.</strong>',
    tech: 'C/C++, Python, FastAPI, Neo4j, Qdrant, Amazon Bedrock, Vue 3, Docker, AWS EC2',
    repo: 'NEO-Intelligent-ITS-Operator',
    links: [['verification','상황별 판단'], ['decisions','판단 근거'], ['evidence','사건 이력'], ['architecture','시스템 구조']]
  },
  {
    id: 'astra', name: 'ASTRA 게임 운영 서버', role: '개인 프로젝트',
    period: '2026.07.06 – 07.13 / 08.02 보강', cover: 'project-astra-content-ops.png',
    alt: '콘텐츠 버전을 배포하거나 이전 버전으로 되돌리는 ASTRA 관리자 화면',
    summary: '잘못 배포한 버전을 되돌리고, 영향을 받은 플레이어에게만 보상을 보내는 서버입니다. <strong>두 번 청구해도 보상은 한 번만 지급됐습니다.</strong>',
    tech: 'C#, .NET 10, Microsoft Orleans, PostgreSQL, Redis, Blazor, OpenTelemetry',
    repo: 'ASTRA-LiveOps-Server',
    links: [['reward-reclaim-result','보상 재청구 시험'], ['decisions','배포 복구'], ['verification','장애 시험'], ['architecture','시스템 구조']]
  },
  {
    id: 'edusync', name: 'EduSync 강의 이어보기', role: '개인 프로젝트',
    period: '2026.07.20 – 07.26 / 08.02 보강', cover: 'project-edusync-event-flow.png',
    alt: '시청 기록이 중복됐거나 늦게 도착했을 때 이어보기 위치를 결정하는 흐름도',
    summary: '서버에 늦게 도착한 시청 기록과 사용자가 직접 되감은 기록을 구분했습니다.',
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
