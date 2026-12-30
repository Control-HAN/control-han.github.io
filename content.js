// DSCL 홈페이지 내용 관리 파일입니다. 항목 하나를 쉼표까지 복사해 추가하세요.
// 문장은 큰따옴표 안에, 각 날짜는 연도-월(YYYY-MM)로 작성합니다.
const lab = {
  email: "hansy@jbnu.ac.kr",
  office: "Engineering Building 4, Room 318",
  summary: "At Jeonbuk National University, we study how robots can adjust their actions in response to people and other robots. We design feedback controllers that let each partner pursue its own goal while sharing a workspace safely.",

  // 첫 화면 소식. link는 선택 사항입니다.
  news: [
    {
      date: "2026-12",
      text: "Our paper on policy imitation for model predictive control with bilinear constraints is now online in ISA Transactions.",
      link: "https://doi.org/10.1016/j.isatra.2026.12.013",
    },
    {
      date: "2026-08",
      text: "Our work on behavior-informed temporal difference model predictive control was featured at the IFAC World Congress in Busan.",
      link: "https://skoge.folk.ntnu.no/prost/proceedings/ifac2026_IFACWC26_preprints/IFAC26_ContentListMedia_3.html#:~:text=Behavior-Informed%20Temporal%20Difference",
    },
    {
      date: "2026-04",
      text: "Our study on safe control with nonuniformly sampled data appeared in the International Journal of Control, Automation and Systems.",
      link: "https://doi.org/10.1007/s12555-026-00019-4",
    },
    {
      date: "2026-02",
      text: "Prof. Han discussed model-based and model-free control of mechanical systems at the KRoC Early-Career Researchers Session.",
      link: "https://kros.org/Conference/ConferenceView.asp?AC=0&CODE=CC20250902&CpPage=299",
    },
    {
      date: "2025-06",
      text: "Prof. Han presented his work on safe cyber-physical systems at the ICROS Outstanding Early-Career Researchers Session.",
      link: "https://hpcforum.kr/release/page?id=250627104213705",
    },
    {
      date: "2024-09",
      text: "Prof. Han joined Jeonbuk National University and established the Dynamic Systems and Control Lab.",
      link: "https://gsee.knu.ac.kr/content/news.html?fidx=103142&pg=vv",
    },
  ],

  // group이 같은 구성원은 자동으로 묶입니다. 학생의 icon은 연구 주제별 도식입니다.
  people: [
    {
      group: "Principal Investigator",
      name: "Seungyong Han",
      korean: "한승용",
      role: "Assistant Professor · Jeonbuk National University",
      bio: "I develop self-orchestrating controllers that help robots work safely with people and other robots. Each partner has its own dynamics, intentions and goals. In a shared workspace, a robot might need to slow its reach so a person can finish a precise movement. My goal is for both partners to adapt to each other and complete their own tasks safely.",
      photo: "han.webp",
      contact: true,
      links: {
        "Google Scholar": "https://scholar.google.com/citations?user=fXESAT8AAAAJ&hl=en",
        GitHub: "https://github.com/Control-HAN"
      },
      history: [
        [
          "2022",
          "Ph.D. in Electronics Engineering, Kyungpook National University"
        ],
        [
          "2019",
          "M.S. in Electronics Engineering, Kyungpook National University"
        ],
        [
          "2016",
          "B.S. in Physics, Yeungnam University"
        ]
      ],
      courses: {
        Undergraduate: [
          "Numerical Analysis (수치해석)",
          "Control Engineering (제어공학)",
          "AI and Mechanical Systems Control (AI-기계융합제어)",
          "Industry Collaborative Capstone Design (기업연계캡스톤디자인)"
        ],
        Graduate: [
          "Linear Systems (선형시스템)",
          "Nonlinear Systems (비선형시스템)",
          "Optimal Control Theory (최적제어이론)",
          "Digital Control (디지털제어)",
          "Reinforcement Learning (강화학습)"
        ]
      },
      research: "In my work supported by the National Research Foundation of Korea, I study how a robot can compare a world model’s predictions with real motion, learn the dynamics it missed and adjust its control policy while preserving stability."
    },
    {
      group: "Graduate Students",
      name: "Chien Do",
      role: "M.S. Student",
      email: "dvachien98@gmail.com",
      keywords: [
        "Control barrier functions",
        "Safe robot manipulation"
      ],
      icon: "safety"
    },
    {
      group: "Graduate Students",
      name: "Hyunseo Cho",
      korean: "조현서",
      role: "M.S. Student",
      email: "dscl.hscho@gmail.com",
      keywords: [
        "Vision–language–action models",
        "Robot manipulation",
        "Neural filtering"
      ],
      icon: "vision"
    },
    {
      group: "Graduate Students",
      name: "Jaewon Lee",
      korean: "이재원",
      role: "Integrated M.S.–Ph.D. Student",
      email: "dscl.jwlee@gmail.com",
      keywords: [
        "Zonotope-based reachability",
        "Learning-based MPC",
        "Mobile robots"
      ],
      icon: "reach"
    },
    {
      group: "Graduate Students",
      name: "Hyungu Lim",
      korean: "임현구",
      role: "M.S. Student",
      email: "dscl.hyun9@gmail.com",
      keywords: [
        "Robot manipulators",
        "Contact force estimation",
        "MuJoCo"
      ],
      icon: "force"
    },
    {
      group: "Undergraduate Researchers",
      name: "Min Jae Moon",
      korean: "문민재",
      role: "Undergraduate Researcher",
      email: "dscl.mjmoon@gmail.com",
      keywords: [
        "Mobile robot control",
        "YOLO-based autonomous docking",
        "Model predictive control"
      ],
      icon: "docking"
    },
  ],

  // 논문은 연도별로 묶입니다. DOI, code, pdf가 없는 경우 해당 줄을 생략합니다.
  papers: [
    {
      date: "2026-12",
      title: "An efficient policy imitation approach for model predictive control with bilinear constraints",
      authors: "Xuyang Guo, Seungyong Han, Suneel Kumar Kommuri, Zhenping Sun, Zhuping Wang, Changzhu Zhang",
      venue: "ISA Transactions",
      details: "Available online",
      doi: "10.1016/j.isatra.2026.12.013",
    },
    {
      date: "2026-08",
      title: "Behavior-Informed Temporal Difference Model Predictive Control",
      type: "conference",
      authors: "Hyunseo Cho, Kyeongdon Lee, Yongsik Jin, Seungyong Han",
      venue: "23rd IFAC World Congress",
      details: "Busan, Republic of Korea · WeB14.3",
      program: "https://skoge.folk.ntnu.no/prost/proceedings/ifac2026_IFACWC26_preprints/IFAC26_ContentListMedia_3.html#:~:text=Behavior-Informed%20Temporal%20Difference",
    },
    {
      date: "2026-04",
      title: "Nonuniform Data-Driven Control for Networked Control Systems with Safe Set",
      authors: "Seungyong Han",
      venue: "International Journal of Control, Automation and Systems",
      details: "24(4), 657–665",
      doi: "10.1007/s12555-026-00019-4",
      code: "https://github.com/Control-HAN/Nonuniform-DataDrivenControl",
    },
    {
      date: "2025-10",
      title: "A Novel Multi-parametric H∞ Filter Design Method for Imperfectly Reconstructed Lateral Vehicle Dynamics",
      authors: "Yongsik Jin, Seungyong Han",
      venue: "International Journal of Control, Automation and Systems",
      details: "23(10), 2987–2995",
      doi: "10.1007/s12555-025-0126-2",
    },
    {
      date: "2025-07",
      title: "Learning-based MPC of sampled-data systems with partially unknown dynamics",
      authors: "Seungyong Han, Xuyang Guo, Suneel Kumar Kommuri",
      venue: "ISA Transactions",
      details: "162, 64–74",
      doi: "10.1016/j.isatra.2025.04.028",
      code: "https://github.com/Control-HAN/Learning-based-MPC",
    },
    {
      date: "2025-11",
      title: "Distributed Robust Model Predictive Consensus Control for Multiagent Systems Subject to Uncertainties and Communication Delays",
      authors: "Xuyang Guo, Zhenping Sun, Seungyong Han, Suneel Kumar Kommuri",
      venue: "10th Asia-Pacific Conference on Intelligent Robot Systems (ACIRS)",
      details: "Haikou, China · 227–233",
      doi: "10.1109/ACIRS66343.2025.11360787",
      type: "conference",
    },
    {
      date: "2025-11",
      title: "Filter Design for Gated Recurrent Unit Neural Networks via a T-S Fuzzy Approach",
      authors: "Yongsik Jin, Jongcheon Park, Seungyong Han",
      venue: "25th International Conference on Control, Automation and Systems (ICCAS)",
      details: "Incheon, Republic of Korea · 1790–1795",
      doi: "10.23919/ICCAS66577.2025.11301182",
      type: "conference",
    },
    {
      date: "2024-08",
      title: "Sampled-Data-Based Iterative Cost-Learning Model Predictive Control for T–S Fuzzy Systems",
      authors: "Seungyong Han, Sejun Park, Sangmoon Lee",
      venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems",
      details: "54(8), 4701–4712",
      doi: "10.1109/TSMC.2024.3388853",
    },
    {
      date: "2024-06",
      title: "Event-Triggered Attitude Controller Design for Unmanned Aerial Vehicles under Cyber Attacks",
      authors: "Seungyong Han, Xuyang Guo, Yongsik Jin, Yongseob Lim, Suneel Kumar Kommuri",
      venue: "33rd IEEE International Symposium on Industrial Electronics (ISIE)",
      details: "Ulsan, Republic of Korea · 1–7",
      doi: "10.1109/ISIE54533.2024.10595751",
      type: "conference",
    },
    {
      date: "2024-04",
      title: "Novel criteria of sampled-data synchronization controller design for gated recurrent unit neural networks under mismatched parameters",
      authors: "Seungyong Han, Suneel Kumar Kommuri, Yongsik Jin",
      venue: "Neural Networks",
      details: "172, 106081",
      doi: "10.1016/j.neunet.2023.12.035",
    },
    {
      date: "2024-04",
      title: "Novel Mismatch Parameter-Dependent Stabilization Approach Based on Sampled-Data Fuzzy Lyapunov Function",
      authors: "Xiaozhen Pan, Seungyong Han, Sangmoon Lee",
      venue: "IEEE Transactions on Fuzzy Systems",
      details: "32(4), 1668–1680",
      doi: "10.1109/TFUZZ.2023.3330907",
    },
    {
      date: "2024-04",
      title: "Data-driven ensemble optimal compensation control for partially known delayed and persistently disturbed nonlinear systems",
      authors: "Xuyang Guo, Changzhu Zhang, Hao Zhang, Seungyong Han, Suneel Kumar Kommuri, Zhuping Wang",
      venue: "Journal of the Franklin Institute",
      details: "361(6), 106706",
      doi: "10.1016/j.jfranklin.2024.106706",
    },
    {
      date: "2022-10",
      title: "Restored Action Generative Adversarial Imitation Learning from observation for robot manipulator",
      authors: "Jongcheon Park, Seungyong Han, S. M. Lee",
      venue: "ISA Transactions",
      details: "129, 684–690",
      doi: "10.1016/j.isatra.2022.02.041",
    },
    {
      date: "2022-06",
      title: "Regional sampled-data synchronization of chaotic neural networks using piecewise-continuous delay dependent Lyapunov functional",
      authors: "Seungyong Han, S. K. Kommuri, O. M. Kwon, S. M. Lee",
      venue: "Applied Mathematics and Computation",
      details: "423, 126994",
      doi: "10.1016/j.amc.2022.126994",
    },
    {
      date: "2022-05",
      title: "Event-Triggered Controller for Synchronization of Chaotic Neural Networks using Clock-Dependent Lyapunov Functionals",
      authors: "Seungyong Han, Sangmoon Lee, Ju H. Park",
      venue: "13th Asian Control Conference (ASCC)",
      details: "Jeju, Republic of Korea · 536–541",
      doi: "10.23919/ASCC56756.2022.9828237",
      type: "conference",
    },
    {
      date: "2022-03",
      title: "Transformed Parameter Dependent Sliding Mode Control for Discrete-Time LPV Systems",
      authors: "Satnesh Singh, Seungyong Han, Sangmoon Lee",
      venue: "IEEE Transactions on Circuits and Systems II: Express Briefs",
      details: "69(3), 1417–1421",
      doi: "10.1109/TCSII.2021.3110719",
    },
    {
      date: "2022-02",
      title: "External Torque Estimation Using Higher Order Sliding-Mode Observer for Robot Manipulators",
      authors: "Suneel Kumar Kommuri, Seungyong Han, Sangmoon Lee",
      venue: "IEEE/ASME Transactions on Mechatronics",
      details: "27(1), 513–523",
      doi: "10.1109/TMECH.2021.3067443",
    },
    {
      date: "2021-12",
      title: "Polynomially parameter dependent exponential stabilization of sampled-data LPV systems",
      authors: "H. I. Jung, Seungyong Han, Satnesh Singh, S. M. Lee",
      venue: "Applied Mathematics and Computation",
      details: "411, 126473",
      doi: "10.1016/j.amc.2021.126473",
    },
    {
      date: "2021-10",
      title: "Adaptive single input sliding mode control for hybrid-synchronization of uncertain hyperchaotic Lu systems",
      authors: "Satnesh Singh, Seungyong Han, S. M. Lee",
      venue: "Journal of the Franklin Institute",
      details: "358(15), 7468–7484",
      doi: "10.1016/j.jfranklin.2021.07.037",
    },
    {
      date: "2021-08",
      title: "Leader-Following Sampled-Data Control of Wheeled Mobile Robots using Clock Dependent Lyapunov Function",
      authors: "Donghee Ye, Seungyong Han, Sangmoon Lee",
      venue: "IEMEK Journal of Embedded Systems and Applications",
      details: "16(4), 119–127",
      doi: "10.14372/IEMEK.2021.16.4.119",
    },
    {
      date: "2021-05",
      title: "Sampled-parameter dependent stabilization for linear parameter varying systems with asynchronous parameter sampling",
      authors: "Seungyong Han, Sangmoon Lee",
      venue: "International Journal of Robust and Nonlinear Control",
      details: "31(8), 3279–3309",
      doi: "10.1002/rnc.5454",
    },
    {
      date: "2021-02",
      title: "Affine Transformed IT2 Fuzzy Event-Triggered Control under Deception Attacks",
      authors: "Seungyong Han, Suneel Kumar Kommuri, Sangmoon Lee",
      venue: "IEEE Transactions on Fuzzy Systems",
      details: "29(2), 322–335",
      doi: "10.1109/TFUZZ.2020.2999779",
    },
    {
      date: "2020-06",
      title: "Event-Triggered H₂ Attitude Controller Design for 3 DOF Hover Systems",
      authors: "Hyein Jung, Seungyong Han, Sangmoon Lee",
      venue: "IEMEK Journal of Embedded Systems and Applications",
      details: "15(3), 139–148",
      doi: "10.14372/IEMEK.2020.15.3.139",
    },
    {
      date: "2019-12",
      title: "Sampled-data Synchronization of Recurrent Neural Networks with Multi-GPUs",
      authors: "Yongsik Jin, Seungyong Han, Jongcheon Park, S. M. Lee",
      venue: "IEEE Symposium Series on Computational Intelligence (SSCI)",
      details: "Xiamen, China · 2172–2177",
      doi: "10.1109/SSCI44817.2019.9002962",
      type: "conference",
    },
    {
      date: "2019-10",
      title: "Variable Impedance Control for Industrial Manipulators Based on Sensor-Less External Force Estimator for CPPS",
      authors: "Jongcheon Park, Seungyong Han, Yongsik Jin, Sangmoon Lee",
      venue: "IEMEK Journal of Embedded Systems and Applications",
      details: "14(5), 259–267",
      doi: "10.14372/IEMEK.2019.14.5.259",
    },
    {
      date: "2019-05",
      title: "Implementation of Tracking Control System for Autonomous Mobile Robot based on State Estimation with Multi-sensor",
      authors: "Yongsik Jin, Seungyong Han, Sangmoon Lee",
      venue: "The Transactions of the Korean Institute of Electrical Engineers",
      details: "68(5), 678–684",
      doi: "10.5370/KIEE.2019.68.5.678",
    },
    {
      date: "2019-04",
      title: "Constrained H∞ control for active suspension systems with aperiodic sampling: A looped functional approach",
      authors: "Seungyong Han, S. M. Lee, Ho Youl Jung, Ju H. Park",
      venue: "6th International Conference on Control, Decision and Information Technologies (CoDIT)",
      details: "Paris, France · 796–800",
      doi: "10.1109/CoDIT.2019.8820565",
      type: "conference",
    },
    {
      date: "2019-03",
      title: "Development of Autonomous Driving Systems Using State Estimator with Multi-rate Sampled-data",
      authors: "Yongsik Jin, Seungyong Han, Eungchang Mason Lee, S. M. Lee, Crino Shin, Jongpil Yun",
      venue: "IEEE International Conference on Consumer Electronics (ICCE)",
      details: "Las Vegas, United States · 8661985",
      doi: "10.1109/ICCE.2019.8661985",
      type: "conference",
    },
    {
      date: "2018-02",
      title: "Sampled-data MPC for leader-following of multi-mobile robot system",
      authors: "Seungyong Han, Sangmoon Lee",
      venue: "The Transactions of the Korean Institute of Electrical Engineers",
      details: "67(2), 308–313",
      doi: "10.5370/KIEE.2018.67.2.308",
    },
  ],

  // 프로젝트. status는 진행 중이면 ongoing, 종료했으면 completed입니다.
  // image는 저장소의 그림 파일명입니다. 확인되지 않은 값은 null로 둡니다.
  projects: [
    {
      status: "ongoing",
      program: "핵심연구 · 기본연구 B",
      title: "월드모델 기반 로봇의 실세계 적응을 위한 자가조율 제어 방법론",
      image: "nrf.png",
      funder: "한국연구재단",
      budget: "3억 1,500만 원",
      period: "2026.09 – 2031.08",
      outputType: "목표 결과물",
      output: "시뮬레이션과 실제 로봇의 동역학 오차를 반영한 안정성 조건 도출 및 자가조율 제어기 실증"
    },
    {
      status: "ongoing",
      program: "신진연구 · 유형 B",
      title: "인간 행동 학습 메커니즘 기반 자율 성장형 전신 제어 프레임워크",
      image: "jin.png",
      funder: "한국연구재단",
      budget: "9억 7,500만 원 (공동과제 총액)",
      period: "2026.03 – 2031.02",
      outputType: "목표 결과물",
      output: "모방학습과 안정성 분석을 결합한 휴머노이드 전신 제어기 개발 및 행동 오차의 자율 학습 검증"
    },
    {
      status: "ongoing",
      program: "글로벌 TOP100",
      title: "물리정보 신경망 기반 크로스 임바디먼트 학습 프레임워크 개발",
      image: "top.png",
      funder: "전북대학교",
      budget: "3,000만 원",
      period: "2026.08 – 2027.01",
      outputType: "현재 성과",
      output: "이기종 로봇의 정책 모방학습 및 다중 이동로봇 충돌 회피 시뮬레이션, 국제 공동논문 3편 집필 중"
    },
    {
      status: "ongoing",
      program: "RHA (S10) · 로봇 파운드리",
      title: "제조 자율화를 위한 공간인지·이상탐지·최적제어 융합형 경량 로봇지능 기술 개발",
      image: "rha.svg",
      funder: "전북대학교",
      budget: "2억 원 (1차년도 팀 전체)",
      period: "2026.11 – 2027.02",
      outputType: "목표 결과물",
      output: "제조 자율화용 경량 로봇지능 기술 개발, SCI급 논문 2편 및 특허 출원 또는 등록 1건 이상"
    },
    {
      status: "ongoing",
      program: "AI 최고급 신진연구자 지원",
      title: "AI 스타펠로우십 지원 · 전북대학교 지역주도형 VITAL센터",
      image: "ai.png",
      funder: "과학기술정보통신부·정보통신기획평가원",
      budget: "115억 5,000만 원 (센터 총액, 기관부담금 포함)",
      period: "2026.07 – 2031.12",
      outputType: "현재 성과",
      output: "반려동물 재활 보조용 PiPER 로봇의 접촉력 추정 시뮬레이션 환경 구축 및 데이터 4,000쌍 평가"
    },
    {
      status: "ongoing",
      program: "ICE FLEX · 산학연 공동교육",
      title: "특수목적 모빌리티 열관리×AI 융합 인재양성팀(HEAT)",
      image: "flex.jpg",
      funder: "전북대학교",
      budget: "8,000만 원 (팀 전체)",
      period: "2026.09 – 2027.02",
      outputType: "목표 결과물",
      output: "전동 건설기계 배터리의 예측 기반 열관리 제어 알고리즘 개발, SCIE 논문 2편 및 AIX-PBL 교과목 1개 개설"
    },
    {
      status: "ongoing",
      program: "글로벌 PBL",
      title: "JX-SPIRIT · 피지컬 AI 핵심 제어 알고리즘 개발",
      image: "pbl.png",
      funder: "전북대학교",
      budget: "1,300만 원",
      period: "2026.05 – 2027.02",
      outputType: "현재 성과",
      output: "Panda 로봇의 관절 상태 추정 실험 및 비선형 동적 시스템의 물리 상태 추정 기술 특허 출원"
    },
    {
      status: "ongoing",
      title: "중소기업 공동연구",
      image: "sme.svg",
      funder: null,
      budget: null,
      period: null,
      outputType: "결과물",
      output: null
    },
    {
      status: "completed",
      program: "RISE · 모빌리티",
      title: "스마트팜 작업 성능 개선을 위한 시각-언어-행동 모델 기반 전신제어 기술 개발",
      image: "ris2.svg",
      funder: "전북대학교 RISE사업단",
      budget: "500만 원 (계획서 기준)",
      period: "2026.05.01 – 2026.08.31 (참여연구원 활동기간)",
      outputType: "계획 결과물",
      output: "시각·언어·행동 모델 기반 작업 계획과 이동로봇·로봇팔 통합 전신제어 기술"
    },
    {
      status: "completed",
      title: "멀티파워소스 및 다단변속기 전동화 시스템 효율 검토기법 개발",
      image: "car.png",
      funder: "현대자동차·기아",
      budget: "8,500만 원 (공동과제 총액)",
      period: "2025.06.23 – 2026.06.19",
      outputType: "결과물",
      output: "비선형계획법과 동적계획법 기반 주행 모드 최적화 코드 및 연비 해석 결과"
    },
    {
      status: "completed",
      program: "신진연구자 역량강화",
      title: "대규모 언어모델 기반 퍼지 강화학습 프레임워크 개발",
      image: "young.jpg",
      funder: "전북대학교",
      budget: "3,000만 원 (기자재 지원)",
      period: "2025.07.01 – 2026.01.31",
      outputType: "결과물",
      output: "MuJoCo 기반 7축 로봇팔 제어 환경, 퍼지 조율 시스템과 TD-MPC·대규모 언어모델 연동 프레임워크"
    },
    {
      status: "completed",
      program: "RISE · 기계시스템공학",
      title: "힘 센서리스 기반 이동식 다관절 로봇의 노지작물 안전 수확 제어시스템 개발",
      image: "ris1.svg",
      funder: "전북대학교 RISE사업단",
      budget: "500만 원 (계획서 기준)",
      period: "2025.09.01 – 2026.01.31 (참여연구원 활동기간)",
      outputType: "계획 결과물",
      output: "이동식 다관절 로봇 모의환경, 접촉력 추정기와 작물 수확용 제어기"
    },
    {
      status: "completed",
      title: "지능제어시스템 온라인 강의 콘텐츠 제작",
      image: "lec.svg",
      funder: "㈜케이브레인컴퍼니",
      budget: "900만 원",
      period: "2025.10.13 – 2026.01.31",
      outputType: "결과물",
      output: "3학점 온라인 강의의 39차시 강의계획서와 세부설계안"
    },
    {
      status: "completed",
      title: "안티드론 대상 사이버공격에 강인한 제어 메커니즘 연구개발",
      image: "kaeri.svg",
      funder: "한국원자력연구원",
      budget: "2,058만 원 (부가세 포함)",
      period: "2025.06.18 – 2025.11.15",
      outputType: "결과물",
      output: "무인기 자세 안정화 제어기, MATLAB 시뮬레이션 검증 결과와 최종보고서"
    },
    {
      status: "completed",
      title: "한글 획 데이터 수집 방법 개발 및 데이터 수집",
      image: "kimm.svg",
      funder: "한국기계연구원",
      budget: "600만 원",
      period: "2025.08.13 – 2025.09.12",
      outputType: "결과물",
      output: "Python 기반 수집 도구, 획 단위로 주석을 단 한글 필기 데이터셋과 수집 방법 보고서"
    },
    {
      status: "completed",
      title: "IAB 제어공학 융복합교육과정 개발",
      image: "iab.svg",
      funder: "전북대학교 글로벌융합대학",
      budget: "1,300만 원",
      period: "2024.10.08 – 2025.01.31",
      outputType: "결과물",
      output: "강화학습과 제어공학을 연계한 15주 강의계획서, 주차별 교재와 강의 슬라이드"
    },
  ],

  // 과제와 구분하여 기존 공개 연구 코드와 영상을 모아 둡니다.
  resources: [
    {
      title: "Self-Orchestrating Control",
      links: { "Robot handoff animation": "handoff.webm" }
    },
    {
      title: "Safe Robotics",
      links: {
        "Simulation video": "https://www.youtube.com/watch?v=yvaKDnukAI8",
        Code: "https://github.com/Control-HAN/PIML-Panda-Dynamics-Learning-byHan"
      }
    },
    {
      title: "Learning-Based Control",
      links: {
        Paper: "https://doi.org/10.1016/j.isatra.2025.04.028",
        Code: "https://github.com/Control-HAN/Learning-based-MPC"
      }
    },
    {
      title: "Cyber-Physical Systems",
      links: {
        Paper: "https://doi.org/10.1007/s12555-026-00019-4",
        Code: "https://github.com/Control-HAN/Nonuniform-DataDrivenControl"
      }
    },
    {
      title: "Aerial Robotics",
      links: {
        "ISIE paper": "https://doi.org/10.1109/ISIE54533.2024.10595751",
        Project: "https://control-han.github.io/UAV-IT2Fuzzy-Control/",
        Code: "https://github.com/Control-HAN/UAV-IT2Fuzzy-Control"
      }
    },
    {
      title: "Mobile Robots",
      links: {
        "Tracking paper": "https://doi.org/10.14372/IEMEK.2021.16.4.119",
        "MPC paper": "https://doi.org/10.5370/KIEE.2018.67.2.308"
      }
    },
  ],

  // 모집 안내
  join: {
    en: "We welcome undergraduate and graduate students interested in robotics, physical AI, or the intersection of control theory and machine learning. If you’d like to work with us, contact Prof. Seungyong Han and tell us which research question interests you.",
    ko: "동적 시스템 및 제어 연구실에서는 제어·AI 융합 기술, 피지컬 AI, 로보틱스 분야에 관심 있는 학부연구생 및 대학원생을 모집합니다. 대학원 진학 또는 학부연구생 활동을 희망하는 학생은 관심 있는 연구 주제와 함께 한승용 교수에게 편하게 연락하시기 바랍니다.",
  },
};
