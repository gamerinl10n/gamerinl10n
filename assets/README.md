# assets

GitHub 프로필과 개인 프로젝트에서 쓰는 이미지 모음입니다. 전체 목록은 [index.json](index.json)에 있고, 파일을 추가하거나 옮긴 뒤 `python3 scripts/build_asset_index.py`를 실행하면 목록이 다시 만들어집니다.

## 구조

| 경로 | 내용 |
|---|---|
| [characters/ugi-kitten/](characters/ugi-kitten/) | 「우기의 하루」 고양이 우기 마스코트. 영상(중국 취업·비자 쇼츠·릴스)과 SNS에 사용 |
| [characters/ugi-ts-cat/](characters/ugi-ts-cat/) | 고양이 귀 서브컬처 캐릭터(TS 고양이 우기). 프로필·일러스트·버튜버 자료 |
| [projects/](projects/) | 프로젝트 미리보기·타이틀 이미지 |
| [branding/](branding/) | 프로필 배너 등 브랜딩 그래픽 |

## 규칙

- 폴더는 `캐릭터/종류/`, 파일 이름은 영어 소문자와 `-`만 씁니다(예: `body/front-three-quarter-left.png`).
- 방향 `left`/`right`는 화면을 보는 사람 기준입니다.
- 같은 캐릭터의 레이어 파일은 같은 캔버스 크기와 기준점을 유지하고 투명 여백을 자르지 않습니다.
- AI로 생성한 파일은 [generated.json](generated.json)에 도구·모델·날짜·참조 원본을 기록합니다.
- 외부에서 링크할 때는 `raw.githubusercontent.com/gamerinl10n/gamerinl10n/master/<path>`를 쓰고, 고정이 필요하면 커밋 해시를 넣습니다.

## 2026-12-17 경로 이동

| 이전 | 현재 |
|---|---|
| `assets/ugi-kitten/views/` | `assets/characters/ugi-kitten/body/` |
| `assets/ugi-kitten/animation/face/` | `assets/characters/ugi-kitten/face/` |
| `assets/ugi-kitten/animation/{gestures,typing,notebook-loop}/` | `assets/characters/ugi-kitten/motion/…` |
| `assets/ugi-kitten/{expressions,parts}/` | `assets/characters/ugi-kitten/{expressions,parts}/` |
| `assets/ugi-kitten/sheets/{expressions,views,parts}.png` | `assets/characters/ugi-kitten/sheets/{expressions,body-views,parts}-sheet.png` |
| `assets/ugi-kitten/instagram-profile.png` | `assets/characters/ugi-kitten/profile/instagram-profile.png` |
| `assets/ugi-ts-cat/*.png` | `assets/characters/ugi-ts-cat/{profile,illustration}/` |
| `assets/ugi-ts-cat/vtuber/*.png` | `assets/characters/ugi-ts-cat/vtuber/sheets/` |
| `assets/ugi-ts-cat/vtuber/live2d/` | `assets/characters/ugi-ts-cat/vtuber/live2d/` |
| `assets/*.jpg`, `cookierun-title.png` | `assets/projects/` |
| `assets/profile-banner.svg` | `assets/branding/` |


## 영상 제작용 공용 에셋 (2026-12-18 추가)

같은 느낌으로 새로 만들 때는 **[GENERATION.md](GENERATION.md)** (생성 프롬프트·참조·후처리·디자인 기준)를 따른다.

| 경로 | 내용 |
|---|---|
| `characters/side-cast/` | 「우기의 하루」 조연. `shiba-lead`(시바견 리드)·`shiba-lead-nervous`(당황), `bear-boss`(곰 그룹장)·`bear-boss-angry`(호통). 우기 그림체로 AI 생성, 생성 기록은 `generated.json` |
| `backgrounds/office.jpg` | 사무실 배경 1080×1920 |
| `audio/sfx/`, `audio/bgm/` | 효과음·배경음악. 출처·라이선스(CC0/자체 합성)는 `audio/CREDITS.md` |
