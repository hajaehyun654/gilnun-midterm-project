# 길눈 간판 사진 합성 시안 5종

2026-10-22 · develop · 디자인 검토용 v1

기존 사진의 주요 간판을 새 디자인으로 교체한 AI 합성 시안이다. 제작에는 내장 image_gen 도구를 사용했다. 실제 건물·상점의 공식 간판 사진으로 오해하지 않도록 앱 적용 시에는 학습용 예시/합성 이미지로 구분한다.

## 시안

| 대상 | 원본 | 합성 시안 | 디자인 |
|---|---|---|---|
| 순대국밥 | [원본](../../images/res_002.jpg) | [시안](res_002-v1.png) | warm ivory, deep charcoal, a restrained brick-red accent |
| 약국 | [원본](../../images/eme_001.jpg) | [시안](eme_001-v1.png) | warm white, forest green, a small coral-red accent |
| 편의점 | [원본](../../images/shp_001.jpg) | [시안](shp_001-v1.png) | warm white, deep teal, a pale mint accent |
| 코인빨래방 | [원본](../../images/shp_009.jpg) | [시안](shp_009-v1.png) | warm white, deep navy, a restrained sky-blue accent |
| 무인카페 | [원본](../../images/res_050.jpg) | [시안](res_050-v1.png) | warm white, dark espresso brown, a muted amber accent |

[원본과 시안 나란히 보기](시안비교.html)

## 공통 디자인

- 간판의 업종 이름을 가장 크게 표시하고 여백을 확보한다.
- 밝은 바탕과 진한 글자, 업종별 보조색으로 가독성을 맞춘다.
- 약국 십자, 세탁기, 커피잔처럼 업종을 구별하는 상징을 사용한다.
- 기존 사진의 건물과 거리 구도를 바탕으로 실제 간판처럼 합성했다. AI 편집으로 주변 세부 표현도 일부 달라질 수 있어 원본과 비교해 검토한다.
- 시안의 주요 문구 순대국밥·약국·편의점·코인빨래방·무인카페를 육안으로 확인했다.

현재 앱/HTML의 운영 이미지 연결과 원본 이미지는 변경하지 않았다. 이 폴더는 디자인 검토용이며, 앱 적용·학습용 예시 표기·콘텐츠 검수 갱신은 시안 선택 후 진행한다. 커밋은 만들지 않았다.

## 생성 프롬프트

최종 사용한 프롬프트 5개는 [prompts.md](prompts.md)에 그대로 저장했다. 입력 사진은 각 항목의 원본이며, 별도 스타일 참조 이미지는 사용하지 않았다.

