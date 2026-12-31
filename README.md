# 한국 경제 전망 | Interactive Dashboard

2027~2030년 한국 경제 전망을 소개하는 **단일 페이지 HTML 대시보드**입니다.

## 실행

- `index.html`을 브라우저에서 열거나 정적 웹 호스팅 서비스에 올립니다.
- 개발 서버는 `python -m http.server 8000` 실행 후 `http://localhost:8000`에 접속합니다.
- 테스트: Node.js 22 이상에서 `npm test`를 실행합니다. (외부 의존성 없음)

## 기능

- 경제 개요 및 기관별 성장률 전망 비교
- 산업별 전망 필터 및 선택 상세 보기
- 위험 요인과 낙관/기본/비관 시나리오 전환
- 인쇄/PDF 출력, 반응형 레이아웃

## 중요 안내

사이트의 전망 수치는 앞선 대화에서 제공된 수치를 표현한 것으로 **기관 공식 원문과 재검증이 필요**합니다. 금융·투자 판단에 사용할 확정 자료가 아닙니다.

## 브랜치 워크플로

`main`은 게시 가능한 기본 버전, `develop`은 개발 브랜치로 사용합니다.

```bash
git switch develop
git switch -c feature/my-change
# 수정 후
git add . && git commit -m "feat: describe change"
git push -u origin feature/my-change
```

GitHub에서 `feature/my-change` → `develop` 풀 리퀘스트를 생성해 검토합니다.

## 새 GitHub 저장소 연결

1. GitHub의 **New repository**에서 `test`라는 저장소를 **비어 있는 상태로** 생성합니다. (README 등 자동 초기화 옵션 선택 안 함)
2. 저장소 폴더에서 다음을 실행합니다.

```bash
git remote add origin https://github.com/26-10409-maker/test.git
git push -u origin main
git push -u origin develop
```

공개 배포를 원하면 GitHub Pages 설정에서 `main` 브랜치의 루트 `/`를 선택하세요.
