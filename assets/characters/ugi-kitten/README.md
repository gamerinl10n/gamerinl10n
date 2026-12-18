# 「우기의 하루」 고양이 우기

짙은 갈색 털, 호박색 눈, 복숭아색 귀 안쪽, 세이지색 테두리의 차콜 후드, 한 가닥 말린 앞머리가 기준입니다. 영상(중국 취업·비자 쇼츠·릴스)과 SNS의 메인 캐릭터입니다.

## 폴더

| 폴더 | 내용 | 규격 |
|---|---|---|
| [body/](body/) | 전신 8방향: `front`, `front-three-quarter-left/right`, `profile-left/right`, `rear-three-quarter-left/right`, `back` | 444×444 투명 PNG, 기준점 (222, 350) |
| [poses/](poses/) | 설명용 전신 자세 8종: `point-left`, `point-right`, `wave`, `think`, `surprised`, `cheer`, `hold-card`(빈 카드), `worried`. `hires/`에 1024px 원본 | 444×444, body/와 같은 키·바닥선. **AI 생성**(2026-12-17, [generated.json](../../generated.json)) |
| [actions/](actions/) | 감정·행동 12종: `explain`, `angry`, `laugh`, `cry`, `shocked`, `facepalm`, `typing`, `thumbsup`, `bow`, `shrug`, `evidence`, `lecture` | 768×768 투명 PNG. **AI 생성**(2026-12-18, [generated.json](../../generated.json)) |
| [face/](face/) | 얼굴 리그: `base` 위에 `eyes-open/half/closed` 1장 + `mouth-rest/small/wide` 1장. [rig.json](face/rig.json)에 순서·타이밍 | 444×444, 좌상단 (0,0) 정렬 |
| [expressions/](expressions/) | 얼굴 전체 표정 8종: `neutral`, `curious`, `focused`, `delighted`, `surprised`, `worried`, `sleepy`, `wink` | face와 같은 캔버스 |
| [parts/](parts/) | 단독 파츠: 귀 2, 앞발 2자세, 꼬리 2자세, 후드, 앞머리 | 각자 여백 포함, 위치·회전축은 장면에서 지정 |
| [motion/](motion/) | `gestures/`(귀·꼬리·앞발 스프라이트 + atlas.json), `typing/`(6프레임 + atlas.json), `notebook-loop/`(장면 키프레임 3장) | atlas.json 좌표 기준 |
| [sheets/](sheets/) | 개별 파일을 잘라낸 원본 시트 3장 | 1774×887 |
| [profile/](profile/) | 인스타그램 프로필 | 1254×1254 |

방향 `left`/`right`는 화면을 보는 사람 기준입니다.

## 사용 규칙

- 얼굴 리그(`face/`)는 상반신 전용입니다. **전신(`body/`) 위에 얼굴 파츠를 포개지 않습니다.**
- 레이어 파일의 투명 여백을 자르지 않습니다. 같은 캔버스·기준점을 유지해야 겹쳐집니다.
- 일부 파일은 443px로 1px 작습니다(원본 그대로). 444×444 상자에 좌상단 정렬로 놓으면 됩니다.
- 새 자세·파츠를 추가할 때는 같은 화풍(굵은 짙은 갈색 외곽선, 단순 셀 채색)을 유지하고, AI 생성물은 [../../generated.json](../../generated.json)에 기록합니다.
- 전체 파일 목록·크기: [../../index.json](../../index.json)
