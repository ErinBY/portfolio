# portfolio 저장소 지침

변세영 PM 포트폴리오 사이트. Figma Make로 만든 코드를 받아 직접 고쳐 쓰는 React 단일 페이지.

## 기본 정보

- 스택: React 18 + Vite 6 + Tailwind 4 (Figma Make 내보내기 구조)
- 배포: `main`에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 GitHub Pages로 자동 배포
- 배포 주소의 하위 경로: `/portfolio/` (`vite.config.ts`의 `base`, `routes.tsx`의 `basename`)
- 실행: `npm i` → `npm run dev` / 빌드 확인: `npm run build`

## 파일 구조

- `src/app/components/Portfolio.tsx`: 사이트 본문 전체. 수정은 대부분 이 파일에서 한다.
  - 섹션 순서: `home` → `about` → `timeline` → `skills` → `projects` → `how-i-work` → `contact`
- `src/assets/`: 프로젝트 스크린샷. 새 이미지는 여기에 넣는다.
- `src/imports/`: Figma Make가 만든 이미지. 손대지 않는다.
- `src/app/components/ui/`: shadcn 기본 컴포넌트. 손대지 않는다.
- `index.html`: 메타 태그(title, description), GA4 태그(`G-2XMFSQ8H6V`)

### 이 저장소에 두지 않는 것

- 이 저장소는 공개다. 사이트에 쓰는 파일만 둔다.
- 작업 원본·연습 자료·백업은 비공개 저장소 `ErinBY/portfolio-works`(`C:\seyoung\work\portfolio-works`)에 둔다.
  - 예전 `pr_01/`, `app.py` 등, `download_2/`는 2026-12-03에 그쪽으로 옮김.
- 프로젝트 카드 문구는 `portfolio-works/projects/{프로젝트}/README.md`의 "문제 → 해결 → 성과"를 원본으로 맞춘다.
- `README.md`의 프로젝트 표도 카드와 함께 고친다.

## 수정 규칙

- 가장 작은 변경으로 해결한다. 이유 없는 리팩토링·구조 변경은 하지 않는다.
- 수정 전 `git status`, `git diff`로 다른 도구가 바꾼 파일이 있는지 본다. 남의 변경은 되돌리지 않는다.
- `vite.config.ts`의 React·Tailwind 플러그인은 빼지 않는다 (Figma Make 동작에 필요).
- `base: '/portfolio/'`, router `basename`은 바꾸지 않는다. 바꾸면 배포 사이트가 깨진다.
- 스타일은 기존 방식대로 인라인 `style` 객체로 쓴다. 강조색은 `#F5C200`, 보조 배경은 `#252530`.
- 외부 링크에는 `target="_blank" rel="noopener noreferrer"`를 붙인다.

## 화면 확인 (화면을 고친 뒤)

1. `npm run dev`로 미리보기를 열고 고친 섹션으로 이동한다.
2. PC 폭 1280px, 휴대폰 폭 390x844에서 같은 곳을 본다 (단어 줄바꿈, 카드 1열 배치).
3. 두 폭 모두 가로 스크롤이 없는지 숫자로 확인한다. 앞 숫자가 더 크면 넘치는 요소를 고친다.
   ```js
   document.documentElement.scrollWidth + '/' + innerWidth
   ```
4. 콘솔 오류가 없는지 본다.
5. 끝나면 화면 크기를 원래대로 되돌린다.
6. 직접 본 것과 보지 않은 것을 나눠 알린다. 보지 않은 것을 봤다고 하지 않는다.

- 디자인 스킬(impeccable, design-taste-frontend, frontend-design)은 사용자가 이름으로 요청했을 때만 점검·다듬기 도구로 쓴다.

## GA4 클릭 추적

- 외부 링크·주요 버튼에는 기존과 같은 형식으로 클릭 이벤트를 붙인다.

```tsx
onClick={() => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'click', {
      event_category: 'outbound',
      event_label: '<snake_case_라벨>',
      value: 1
    });
  }
}}
```

- `event_label`은 기존 라벨과 겹치지 않게 짓는다.

## 콘텐츠 원칙

- 웹·PDF·PPT 포트폴리오의 문구와 수치는 서로 똑같이 맞춘다. 한쪽을 고치면 다른 쪽도 고쳐야 하는지 알려 준다.
- 수치(건수, 기간, 팀 인원 등)는 사용자가 준 값만 쓴다. 지어내지 않는다.
- 문장은 짧게. 채용 담당자가 3초 안에 핵심을 읽을 수 있게 쓴다.
- 프로젝트 카드 형식: 번호(`Project #0N`) · 제목 · 역할/팀 인원 · 문제 → 해결 → 성과 · 링크(PRD, 데모)

## 커밋 ("커밋해줘")

- 형식: `포트폴리오__{무엇을 왜 바꿨는지}(도구명)` 한글로 쓴다.
  - 예: `포트폴리오__Project #04 카드 추가(Claude)`, `포트폴리오__모바일 About 카드 1열로 변경(Claude)`
  - "수정", "업데이트"만 쓰지 않는다. 바뀐 화면·내용을 쓴다.
- 커밋 작성자는 git 설정의 '세영' 그대로 둔다.
- 순서
  1. `git status --short`, `git diff --stat`으로 바뀐 파일을 본다.
  2. 이번 대화에서 고친 파일만 `git add {파일}`로 넣는다. `git add .`, `git commit -a`는 쓰지 않는다.
  3. 파일 전체가 바뀐 것처럼 보이면 줄바꿈 문제이므로 커밋하지 말고 원인부터 본다.
  4. 비밀번호·API 키·개인정보가 보이면 멈추고 알린다.
- amend는 하지 않고 새 커밋을 만든다. 훅이 실패하면 `--no-verify`로 넘기지 않는다.
- 커밋 해시, 메시지, 파일 수, 커밋에 넣지 않은 파일을 알린다. "아직 푸시 안 함"도 알린다.

## 푸시 ("푸시해줘", "올려줘", "배포해줘")

- push하면 바로 GitHub Pages에 배포된다. 사용자가 요청했을 때만 한다.
- 순서
  1. 커밋 순서대로 커밋한다 (이미 커밋돼 있으면 건너뜀).
  2. `npm run build`가 통과하는지 확인한다. 실패하면 push하지 않는다.
  3. `git fetch` → `git status -sb` → `git pull --rebase` → `git push`
  4. `git status -sb`로 origin/main과 같아졌는지 확인한다.
- `pull --rebase`에서 충돌이 나면 멈추고 충돌 파일을 알린다. 한쪽을 임의로 고르지 않는다.
- 알릴 것: 커밋 해시, "1~2분 뒤 자동 배포, 열어 둔 탭은 Ctrl+F5". 배포된 사이트를 직접 열어 보지 않았으면 그렇다고 말한다.

## 하지 않는 것

- `git reset --hard`, 강제 푸시, rebase -i 등 git 기록 바꾸기
- 확인 없이 파일·폴더를 대량 삭제하기
- 사용자 확인 없이 push(배포)하거나 외부로 발송하기
- API 키, 비밀번호, 실제 개인정보를 저장소에 적기
