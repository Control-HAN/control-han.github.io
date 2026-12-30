# Dynamic Systems and Control Lab · Jeonbuk National University

[DSCL 홈페이지](https://control-han.github.io/) · [구성원](https://control-han.github.io/#people) · [논문](https://control-han.github.io/#publications) · [연구](https://control-han.github.io/#projects) · [학생 모집](https://control-han.github.io/#join)

## 홈페이지 관리

1. [content.js 편집](https://github.com/Control-HAN/control-han.github.io/edit/main/content.js)에서 수정할 항목을 찾습니다.
2. 기존 항목 하나를 여는 중괄호부터 닫는 중괄호 뒤 쉼표까지 복사해 내용을 바꿉니다. 문장은 큰따옴표로 감쌉니다.
3. **Commit changes**로 main 브랜치에 저장합니다. GitHub Pages 배포가 끝나면 홈페이지에 반영됩니다.

| 변경할 내용 | content.js 항목 | 입력 요령 |
| --- | --- | --- |
| 첫 화면 소식 | news | 날짜, 문장, 링크를 추가하면 최신순으로 표시됩니다. |
| 연구실 구성원 | people | 이름, 과정, email과 연구 키워드(keywords)를 수정합니다. group이 같은 구성원끼리 묶입니다. 학생용 icon은 safety, vision, reach, force, docking 중 하나입니다. |
| 학술지 및 학술대회 | papers | date는 YYYY-MM 형식입니다. 학술대회에는 type을 "conference"로 넣습니다. doi에는 DOI 번호만, code와 pdf에는 URL을 입력합니다. 정렬과 건수, 기본 BibTeX는 자동으로 생성됩니다. |
| 프로젝트 | projects | status는 ongoing 또는 completed로 설정합니다. funder는 지급기관, budget은 연구비, period는 기간, outputType과 output은 결과물 구분과 내용입니다. 대표 그림을 최상단에 올리고 image에 파일명을 적습니다. 미확인 항목은 null로 두면 —로 표시됩니다. |
| 모집 안내 | join | en과 ko 문구를 각각 수정합니다. |
| 공용 연락처 | email, office | 담당자 이메일과 연구실 연락처를 수정합니다. |

사진 파일은 저장소에 먼저 업로드하고 photo에 대소문자와 확장자를 포함한 파일명을 입력합니다. 학생 정보는 본인이 공개에 동의한 항목만 사용합니다. 논문 목록에는 연구실 설립 전 한승용 교수의 연구 실적도 포함되어 있습니다. BibTeX는 표시된 서지정보에서 자동 생성하므로 인용할 때 출판사 서지와 대조해 주세요.

## 파일 구성

- `index.html`은 화면 구성과 공통 메뉴, 하단 연락처를 담고 있습니다.
- `style.css`는 화면 크기별 레이아웃과 서체, 색상을 설정합니다.
- `site.js`는 메뉴 전환과 콘텐츠 표시, 논문 필터를 처리합니다.
- `robot.js`는 두 로봇팔이 중앙 작업대에서 부품을 주고받는 과정을 역기구학으로 표현한 14.4초 반복 애니메이션입니다. `handoff.webm`은 같은 동작을 담은 무음 영상입니다. 두 자료는 상호조율을 설명하는 예시입니다.
- `mark.svg`는 태극의 두 곡선에 피드백 화살표와 제어 블록선도의 합산 기호를 결합한 연구실 심벌입니다. `han.webp`는 교수 사진입니다.

미리보기는 저장소를 내려받아 압축을 풀고 index.html을 열면 됩니다. 배포 설정은 **Settings → Pages → Deploy from a branch → main → /(root)** 입니다. 별도 패키지나 빌드 과정은 필요하지 않습니다.

## Design reference · 템플릿 참고 출처

**[Dynamic Mobility Lab, Georgia Tech](https://dynamicmobility.github.io/)** 의 상단 메뉴, 로봇 영상 중심의 메인 화면, 세 가지 바로가기, 최신 소식 및 연도별 논문 목록을 참고했습니다. DSCL의 HTML, CSS, JavaScript, 심벌과 로봇 애니메이션은 이 사이트를 위해 새로 작성했습니다. 원 사이트의 소스 코드, 로고 및 영상은 포함하지 않았습니다.

## 연구실 자료 출처

- [기존 DSCL 홈페이지](https://sites.google.com/view/jbnu-dscl) · 연구 분야, 학생 모집 안내, 시뮬레이션 영상
- [전북대학교 기계시스템공학부](https://mse.jbnu.ac.kr/main/menu?gc=492NFKG) · 연락처 및 교과목
- [Google Scholar](https://scholar.google.com/citations?user=fXESAT8AAAAJ&hl=en) · [경북대학교 연구실 논문 목록](https://cpsc-lab.github.io/publications_cpsc/) · 논문별 DOI와 학회 프로그램
- [경북대학교 교수 임용 소식](https://gsee.knu.ac.kr/content/news.html?fidx=103142&pg=vv) · [ICROS 2025](https://2025.icros.org/?page_id=51) · [KRoC 2026](https://kros.org/Conference/ConferenceView.asp?AC=0&CODE=CC20250902&CpPage=299)
- [Control-HAN 연구 코드](https://github.com/Control-HAN?tab=repositories)
