#!/usr/bin/env python3
"""assets/ 아래 파일을 훑어 assets/index.json 카탈로그를 다시 만든다.

사용: python3 scripts/build_asset_index.py
- 파일을 추가·이동한 뒤 실행해서 index.json을 갱신한다.
- 종류(kind)와 용도(use)는 아래 RULES의 경로 접두어로 정한다. 새 폴더를 만들면 RULES에 한 줄 추가한다.
"""
import json
import os
import struct

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(ROOT, "assets")
RAW = "https://raw.githubusercontent.com/gamerinl10n/gamerinl10n/master/"

# (경로 접두어, 캐릭터, 종류, 용도) — 위에서부터 처음 맞는 규칙을 쓴다.
RULES = [
    ("characters/ugi-kitten/actions/", "ugi-kitten", "action", "감정·행동 전신 12종(설명·화남·웃음·울음·충격·한숨·폰 타이핑·엄지척·꾸벅·으쓱·증거 들이밀기·훈계, 768px 투명, AI 생성)"),
    ("characters/side-cast/", "side-cast", "actor", "「우기의 하루」 조연(시바견 리드·곰 그룹장, 표정별 768px 투명 PNG, 우기 그림체로 AI 생성)"),
    ("backgrounds/", None, "background", "영상 배경 1080×1920 (우기 그림체, AI 생성)"),
    ("audio/sfx/", None, "sfx", "효과음 48kHz WAV (CC0 또는 자체 합성, audio/CREDITS.md)"),
    ("audio/bgm/", None, "bgm", "배경음악 (CC0, audio/CREDITS.md)"),
    ("characters/ugi-kitten/body/", "ugi-kitten", "body-view", "전신 8방향 정적 원화 (444×444, 기준점 222,350)"),
    ("characters/ugi-kitten/poses/hires/", "ugi-kitten", "body-pose-hires", "설명용 전신 자세 고해상도 원본 (1024×1024, 생성 에셋)"),
    ("characters/ugi-kitten/poses/", "ugi-kitten", "body-pose", "설명용 전신 자세 (생성 에셋, body/와 같은 444×444·기준선)"),
    ("characters/ugi-kitten/face/", "ugi-kitten", "face-rig", "얼굴 리그 레이어: base 위에 눈 1장 + 입 1장 (444×444)"),
    ("characters/ugi-kitten/expressions/", "ugi-kitten", "expression", "얼굴 전체 표정 (444×444, face-rig와 같은 캔버스)"),
    ("characters/ugi-kitten/parts/", "ugi-kitten", "part", "조합용 단독 파츠 (위치·회전축은 장면에서 지정)"),
    ("characters/ugi-kitten/motion/", "ugi-kitten", "motion", "스프라이트 시트·루프 (atlas.json 좌표 참고)"),
    ("characters/ugi-kitten/sheets/", "ugi-kitten", "sheet", "생성 원본 시트 (개별 파일의 출처)"),
    ("characters/ugi-kitten/profile/", "ugi-kitten", "profile", "SNS 프로필 이미지"),
    ("characters/ugi-ts-cat/profile/", "ugi-ts-cat", "profile", "TS 고양이 프로필 시안·아바타"),
    ("characters/ugi-ts-cat/illustration/", "ugi-ts-cat", "illustration", "완성 일러스트"),
    ("characters/ugi-ts-cat/vtuber/sheets/", "ugi-ts-cat", "vtuber-sheet", "버튜버 캐릭터 시트 (전신 3방향 + 표정)"),
    ("characters/ugi-ts-cat/vtuber/live2d/", "ugi-ts-cat", "live2d", "Live2D 제작 참고·파츠 분리 초안"),
    ("projects/", None, "project-preview", "프로젝트 미리보기·타이틀 이미지"),
    ("branding/", None, "branding", "프로필·브랜딩 그래픽"),
]


def image_size(path):
    with open(path, "rb") as f:
        head = f.read(32)
        if head[:8] == b"\x89PNG\r\n\x1a\n":
            return struct.unpack(">II", head[16:24])
        if head[:2] == b"\xff\xd8":
            f.seek(2)
            while True:
                marker, size = struct.unpack(">2sH", f.read(4))
                if marker[1] in (0xC0, 0xC1, 0xC2):
                    f.read(1)
                    h, w = struct.unpack(">HH", f.read(4))
                    return w, h
                f.seek(size - 2, 1)
    return None


def main():
    items = []
    for root, _, files in os.walk(ASSETS):
        for name in sorted(files):
            if name in ("index.json", "generated.json") or name.endswith(".md"):
                continue
            full = os.path.join(root, name)
            rel = os.path.relpath(full, ASSETS).replace(os.sep, "/")
            rule = next((r for r in RULES if rel.startswith(r[0])), None)
            entry = {
                "path": "assets/" + rel,
                "id": os.path.splitext(rel)[0].replace("/", "."),
                "character": rule[1] if rule else None,
                "kind": rule[2] if rule else "other",
                "use": rule[3] if rule else "",
                "bytes": os.path.getsize(full),
                "raw_url": RAW + "assets/" + rel,
            }
            ext = name.lower().rsplit(".", 1)[-1]
            if ext in ("png", "jpg", "jpeg", "apng"):
                try:
                    size = image_size(full)
                    if size:
                        entry["width"], entry["height"] = size
                except Exception:
                    pass
            items.append(entry)
    items.sort(key=lambda e: e["path"])
    meta_path = os.path.join(ASSETS, "generated.json")
    generated = {}
    if os.path.exists(meta_path):
        generated = json.load(open(meta_path, encoding="utf-8"))
        for e in items:
            if e["path"] in generated:
                e["generated"] = generated[e["path"]]
    out = {"version": 1, "note": "scripts/build_asset_index.py가 만든다. 직접 고치지 말 것.", "count": len(items), "items": items}
    with open(os.path.join(ASSETS, "index.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"assets/index.json: {len(items)} items")


if __name__ == "__main__":
    main()
