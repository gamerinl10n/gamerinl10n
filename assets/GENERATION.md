# 영상용 에셋 생성 레시피 — 「우기의 하루」 만화 애니메이션형

중국 취업·비자 쇼츠(Notion 17번, 프로젝트 `Documents\china-career-shorts`)에 쓰는 그림·소리를 **같은 느낌으로 다시 만들기 위한 기록**이다. 기준 영상은 프로젝트의 `episodes/ep01-evidence` v5 모션 코믹(2026-12-18 우기 확정 — 지금까지 가장 좋은 디자인). 그림·색·글꼴·소리는 v4에서 확정한 기준 그대로다.
새 에셋을 만들면 이 레시피를 따르고, 결과를 이 저장소에 먼저 올린 뒤 영상에 쓴다. 생성 기록은 `generated.json`, 목록은 `index.json`(`python3 scripts/build_asset_index.py`).

## 1. 그림 생성 (Higgsfield)

- 모델: `seedream_5_5`(1장 약 1크레딧). 실패하면 참조 이미지를 1장으로 줄이거나 흰 배경으로 다시 시도. 표정 변형은 원본 생성 작업(job id)을 참조로 넣는다.
- 참조 이미지(raw.githubusercontent.com 주소를 `media_import_url`로 가져와 사용):
  - 우기: `characters/ugi-kitten/body/front.png` + `characters/ugi-kitten/poses/cheer.png`
  - 조연 표정 변형: 해당 조연 원본의 job id (`generated.json` 참고)
- 비율 1:1(캐릭터), 9:16(배경). 배경은 참조 없이 텍스트만으로 생성이 더 안정적이었다.

### 프롬프트 틀 (영어로 그대로 사용)

**우기 감정·행동** (`characters/ugi-kitten/actions/<name>.png`)
```
The EXACT same black kitten mascot as the references (same dark brown-black fur, big round amber eyes,
same hoodie outfit, same thick lineart and soft cel shading, same chibi proportions).
Pose: <행동 묘사>. Full body, plain pure white background, centered, no text.
```
지금까지의 행동 묘사: explain(손가락 들고 신나게 설명, 입 벌림) · angry(주먹 들고 발 구름, 분노 마크, 김) · laugh(눈 감고 배 잡고 크게 웃음) · cry(만화식 눈물 줄기) · shocked(입 떡, 털 곤두섬) · facepalm(한 손으로 얼굴 가림, 한숨) · typing(양손으로 폰 타이핑, 혀 살짝) · thumbsup(엄지척 + 윙크) · bow(공손히 꾸벅, 눈웃음) · shrug(양손 들고 으쓱, 시큰둥) · evidence(폰 화면을 내밀며 의기양양) · lecture(손가락으로 정면을 가리키며 훈계)

**조연** (`characters/side-cast/<animal>-<role>[-<mood>].png`)
```
Full-body chibi character in EXACTLY the same art style as the reference kitten mascot: same thick dark brown
lineart, same soft cel shading, same big-head small-body proportions, same color saturation.
A <동물> office <직책>, <옷차림>, <소품>, <표정>. Plain pure white background, single character centered,
full body visible with margin, no text, no shadow on ground.
```
표정 변형: `The exact same <동물> <직책> character as the reference (same outfit ..., same art style and lineart), now <표정·동작>. Full body, plain pure white background, centered, no text.`
현재 조연: 시바견 리드(흰 셔츠·남색 넥타이·사원증·클립보드, 평소/당황), 곰 그룹장(진회색 정장·빨간 넥타이·안경, 평소/호통). 사람 대신 동물 직장인으로 만든다.

**배경** (`backgrounds/<place>.jpg`)
```
Vertical background illustration, cute hand-drawn anime cartoon style with thick dark brown outlines and
soft cel shading, warm pastel colors. <장소 묘사>. The lower-middle area is open floor space.
No people, no animals, no text.
```

## 2. 후처리

1. 결과 PNG 다운로드(d8j0ntlcm91z4.cloudfront.net — 허용 도메인 필요)
2. `python3 scripts/cutout_white_bg.py in.png out.png` → 가장자리 흰 배경 제거
3. 150px 미만 잡티 조각 제거 후 **768×768**로 축소(캐릭터), 배경은 1080×1920 중앙 자르기 JPG(품질 88)
4. 우기 원본(`poses/cheer.png`)과 나란히 놓고 그림체·색·비율을 눈으로 확인. 다르면 버리고 다시 생성
5. 이 저장소에 커밋 → `generated.json`에 tool·model·date·job_id·references·post 기록 → 인덱스 재생성

## 3. 화면 디자인 기준 (영상 프로젝트 쪽 값)

- 색: 잉크 `#3B2A24`(검정 대신 우기 선화 갈색) · 크림 `#FFF7EC` · 버터 `#FFD98A` · 코랄 `#FF8A7A` · 민트 `#8ED1BE` · 하늘 `#9CC8F0` · 라벤더 `#C9B6E8` · 어두운 장면 `#3A3350`. 원색 빨강·노랑·순검정은 쓰지 않는다.
- 글꼴: 쿠키런체(있을 때, 게임 산업군 2차 창작에는 사용 금지) → 없으면 Jua. 자막·말풍선·강조 글자 모두 둥근 계열.
- 소리: `audio/` — 효과음·배경음악 CC0 또는 자체 합성(`audio/CREDITS.md`). 배경음악은 목소리보다 10~14dB 낮게, 말하는 구간 자동 감쇠.
- 화면 구성: 만화 한 페이지(칸 2~3개)가 내레이션 호흡에 따라 칸 단위로 열리는 모션 코믹. 넓은 상황 칸 → 핵심 단어 클로즈업 작은 칸 → 반 박자 늦은 큰 반응 칸. 인물은 바닥에 세우고 접지 그림자·시선·앞가림을 맞춘다. 집중선·흔들림·칸 밖 연출은 결정적인 순간에만.
- 움직임: 초당 15장 끊기, 손그림 선 떨림, 망점, 만화 컷 전환, 집중선·효과 말칸, 우기 행동 그림 + 동작 프리셋(talk·bounce·shake·wobble·nod·float·stomp)으로 쉬지 않고 연기.
