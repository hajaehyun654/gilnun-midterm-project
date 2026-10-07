# [PRD & SRS 통합 명세서] 외국인을 위한 한국 간판 읽기 & 장소 이해 앱
> **프로젝트명(가칭)**: SignKo (간판콕)  
> **버전**: v1.0.0  
> **문서 작성일**: 2026-10-07  
> **문서 상태**: Approved (초안 확정)  
> **대상 플랫폼**: Android (Galaxy) / Windows 개발 환경

---

## 1. 문서 개요 (Overview)

### 1.1 목적
본 문서는 한국에 방문 중이거나 방문 예정인 외국인 여행자/학습자를 위해, 간판 이미지를 보고 직관적으로 장소의 정체와 문화를 학습할 수 있는 모바일 앱 **SignKo(간판콕)**의 제품 요구사항(PRD)과 기술적 소프트웨어 요구사항(SRS)을 통합 기술한 명세서이다.

### 1.2 배경 및 문제 정의 (Problem Statement)
* **표음문자의 맹점**: 한글은 자모음 결합 원리만 익히면 외국인도 수 시간 내에 '읽기(음독)'는 가능하다.
* **실제 여행 페인포인트**: 길거리에서 '김밥천국', '노래연습장', '올리브영'을 읽을 수는 있어도, **"그곳이 실제로 무엇을 파는 곳인지, 어떤 시스템으로 이용하는지"** 알지 못해 입장과 이용을 망설인다.
* **기존 번역기(구글 렌즈 등)의 한계**: 직역 위주 번역(예: '김밥천국' → 'Kimbap Heaven')에 그쳐, 매장의 업종(분식), 주문 방식(선불/주문표), 이용 에티켓 등의 실질적인 문화적 맥락을 제공하지 못한다.

### 1.3 제품 비전 및 핵심 가치 (Value Proposition)
> **"단순 글자 번역을 넘어, 한국의 길거리 문화를 가장 쉽고 빠르게 스와이프로 체득하는 모바일 사전"**
* **Active Recall 학습**: 틴더식 스와이프 및 3D 카드 플립을 통해 사용자가 스스로 장소를 추론하고 정답을 확인.
* **초경량 & 초고속**: 런타임 AI API 호출 없이 정제된 정적 데이터(JSON)와 온디바이스 기술(OCR, TTS)로 오프라인 호환 및 제로 레이턴시(Zero-latency) 구현.
* **저용량 CDN 스트리밍**: 500~1,000장의 간판 이미지를 Cloudflare R2 + Workers를 통해 스트리밍하여 앱 설치 용량을 30MB 이하로 최소화.

---

## 2. 제품 요구사항 정의서 (PRD - Product Requirements)

### 2.1 타깃 사용자 페르소나 (Target Personas)
* **페르소나 A (한국 여행 중인 20대 외국인 관광객)**: 한글 자모는 대략 읽을 줄 알지만, 식당이나 가게 문 앞에 서서 들어갈지 말지 망설임. 길거리에서 즉각적인 도움과 쉬운 학습을 원함.
* **페르소나 B (K-컬처 관심 학습자 / 방한 예정자)**: 한국 드라마와 예능을 통해 한국어 간판에 흥미가 있으며, 여행 오기 전 틴더처럼 심심할 때 넘겨보며 실전 한국 가게들을 미리 익히고 싶음.

### 2.2 사용자 여정 (User Journey)
1. **탐색 (Explore)**: 앱을 켜면 틴더 형식의 카드 스택이 노출됨.
2. **인지 및 추론 (Think)**: 간판 사진과 한글/발음을 보고 "이곳은 무슨 가게일까?" 유추.
3. **확인 (Flip)**: 카드를 터치하여 뒤집으면 업종, 이용 팁, 다국어 번역이 등장.
4. **결정 (Swipe)**: 
   - 👈 왼쪽: 잘 모르겠음 (오답노트로 분류, 반복 복습)
   - 👉 오른쪽: 알겠음 (학습 완료, 도감 수집률 상승)
5. **실전 활용 (Camera)**: 길거리에서 모르는 간판을 카메라로 비추면 즉시 해당 가게 정보를 매칭해 확인.

---

### 2.3 기능 요구사항 명세 (Functional Requirements)

| ID | 기능명 | 우선순위 | 상세 설명 |
| :--- | :--- | :---: | :--- |
| **FR-01** | **틴더형 카드 스와이프 단어장** | P0 | 좌우 스와이프 제스처를 지원하는 카드 스택 UI. 부드러운 물리 애니메이션 제공. |
| **FR-02** | **3D 카드 플립 (앞/뒷면 분리)** | P0 | 카드를 탭하면 앞면(간판 사진+발음)에서 뒷면(업종+장소설명+이용팁)으로 3D 회전. |
| **FR-03** | **한국어 음성 발음(TTS)** | P0 | 간판 텍스트를 네이티브 한국어 발음으로 들려주는 스피커 버튼. |
| **FR-04** | **오답노트 & 스마트 복습** | P0 | 좌측 스와이프(모름)된 카드만 별도 필터링하여 집중 반복 학습 제공. |
| **FR-05** | **상황별 테마 필터링** | P1 | [응급/안전], [식당/카페], [쇼핑/편의], [놀거리] 등 테마별로 카드 덱 선택 가능. |
| **FR-06** | **간판 도감 & 수집 배지 (게이미피케이션)** | P1 | 전체 500~1,000개 간판 중 수집률(%) 표시 및 테마별 정복 배지 부여. |
| **FR-07** | **온디바이스 카메라 간판 스캐너** | P1 | 카메라로 간판 촬영 시 온디바이스 OCR로 글자 인식 후 내부 데이터와 일치율 매칭. |
| **FR-08** | **데일리 추천 학습** | P2 | 매일 오늘의 추천 간판 5~10개를 카드 덱 형태로 자동 추천. |
| **FR-09** | **시험/퀴즈 모드** | P2 | 간판 사진을 보고 알맞은 가게 종류나 역할을 맞히는 4지선다 퀴즈. |
| **FR-10** | **다국어 지원 토글** | P0 | 기본 영어(EN), 일본어(JA), 중국어 간체(ZH) 언어 변경 기능. |

---

## 3. 소프트웨어 요구사항 명세서 (SRS - Software Requirements)

### 3.1 시스템 아키텍처 (System Architecture)

```
[클라이언트 (Android/Galaxy)]
  │
  ├─ [UI Layer]: React Native / Expo (Tinder Swipe & 3D Flip)
  ├─ [Local Engine]: 
  │    ├─ TextToSpeech (안드로이드 내장 엔진)
  │    ├─ Google ML Kit (온디바이스 Text Recognition OCR)
  │    └─ SQLite / AsyncStorage (오프라인 학습 진도, 오답노트 저장)
  │
  └─ [Network Layer] (인터넷 연결 시)
       │
       ▼
[클라우드 인프라 (Cloudflare)]
  ├─ Cloudflare Workers (경량 API Gateway / 메타데이터 서빙)
  └─ Cloudflare R2 (간판 이미지 WebP 스트리밍 & CDN 캐시)
```

### 3.2 기술 스택 선정 (Tech Stack)
* **Mobile Framework**: React Native (Expo SDK 51+)
  * 선정 근거: Windows 환경에서 쉬운 안드로이드 빌드, 강력한 제스처 라이브러리(`react-native-reanimated`, `react-native-gesture-handler`) 보유.
* **On-Device OCR**: `@react-native-ml-kit/text-recognition` (Google ML Kit 기반)
* **TTS**: `expo-speech` (기기 내장 로컬 한국어 음성 엔진 사용)
* **로컬 스토리지**: `expo-sqlite` 또는 `@react-native-async-storage/async-storage`
* **백엔드 & 스토리지**: Cloudflare Workers + Cloudflare R2 (Wrangler CLI 배포)
* **이미지 포맷**: WebP (품질 80%, 해상도 가로 800px 기준 이미지당 평균 40~50KB)

---

### 3.3 데이터 모델 명세 (Data Schema)

#### (1) 간판 데이터 엔티티 (`SignItem`)
```typescript
interface SignItem {
  id: string;                    // 예: "food_kimbap_001"
  nameKorean: string;            // 예: "김밥천국"
  pronunciationRoman: string;    // 예: "Gim-bap-cheon-guk"
  category: "restaurant" | "cafe" | "emergency" | "shopping" | "leisure";
  imageUrl: string;              // Cloudflare R2 CDN URL
  summary: {
    en: string;                  // "K-Snack (Bunsik) Restaurant"
    ja: string;                  // "韓国軽食(粉食)レストラン"
    zh: string;                  // "韩国简餐(粉食)餐厅"
  };
  description: {
    en: string;                  // 상세 설명 다국어
    ja: string;
    zh: string;
  };
  visitTips: {
    en: string[];                // ["Check order paper", "Water and kimchi are self-service"]
    ja: string[];
    zh: string[];
  };
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];                // ["분식", "김밥", "혼밥", "가성비"]
}
```

#### (2) 사용자 학습 상태 엔티티 (`UserProgress`)
```typescript
interface UserProgress {
  userId: string;
  learnedSignIds: string[];      // 우측 스와이프(알아요) 목록
  reviewSignIds: string[];       // 좌측 스와이프(오답노트) 목록
  categoryProgress: {
    [category: string]: {
      total: number;
      completed: number;
    };
  };
  earnedBadgeIds: string[];      // 획득한 배지 ID 목록
  lastDailyStudyDate: string;    // YYYY-MM-DD
}
```

---

### 3.4 화면 흐름 및 UI 인터랙션 (Screen Flow)

1. **메인 홈 (Swipe Study Screen)**
   - 상단: 테마 카테고리 필터 칩 (`전체`, `식당/카페`, `응급`, `편의`, `오답노트`)
   - 중앙: 카드 덱 컴포넌트
     - **앞면**: 간판 사진 풀사이즈(비율 4:5), 하단에 한글명 & 로마자, 우하단 🔊 음성 버튼
     - **탭 제스처**: 카드가 Y축 180도 회전(Flip)하여 뒷면 노출
     - **뒷면**: 업종 태그, 장소 설명, 필수 이용 팁 목록, 다국어 텍스트
     - **좌/우 드래그**: 
       - 좌측 드래그 시 붉은색 "NEED REVIEW" 스탬프 오버레이
       - 우측 드래그 시 초록색 "GOT IT!" 스탬프 오버레이
   - 하단: 컨트롤 버튼 (`취소/되돌리기`, `오답(X)`, `정답(O)`, `발음듣기`)

2. **간판 도감 화면 (Pokedex Collection Screen)**
   - 그리드 뷰(3열)로 전체 간판 썸네일 노출
   - 미학습 간판: 물음표/실루엣 처리
   - 학습 완료 간판: 컬러 사진 및 배지 표시, 상세 모달 열람 가능
   - 상단 달성률 프로그레스 바 (예: "총 1,000개 중 142개 수집 - 14.2%")

3. **카메라 스캔 화면 (Camera OCR Screen)**
   - 카메라 뷰파인더 가이드라인 제공
   - 촬영 즉시 로컬 OCR 수행 → 추출된 텍스트와 DB 간의 Levenshtein 거리(문자열 유사도) 계산
   - 매칭된 카드가 바텀시트로 즉시 팝업

4. **퀴즈 모드 화면 (Quiz Screen)**
   - 10문제 단위 4지선다 퀴즈 (간판 사진 보고 알맞은 설명/가게 맞히기)

---

### 3.5 비기능적 요구사항 (Non-Functional Requirements)

1. **성능 (Performance)**:
   - 카드 스와이프 및 플립 애니메이션: 60fps 보장 (Reanimated UI 스레드 처리)
   - 이미지 로딩: WebP 포맷 사용 및 디스크 캐싱(LRU Cache) 적용으로 첫 스와이프 시 100ms 이내 렌더링.
2. **저장 용량 (Storage & Bundle Size)**:
   - 앱 기본 APK 설치 크기: **35MB 이하** 유지 (대용량 이미지는 Cloudflare R2 원격 분리).
3. **오프라인 동작 (Offline Resilience)**:
   - 캐시된 카드(최근 50장) 및 로컬 텍스트 사전은 네트워크 연결이 없는 지하철/음영지역에서도 온디바이스 동작 가능.
4. **안정성 (Reliability)**:
   - 비정상 종료 방지를 위해 OCR 텍스트 매칭 실패 시 "인식되지 않았습니다. 단어장에서 검색해 보세요" 안내 및 예외 처리.

---

## 4. 구현 의사결정 사항 및 확인 질문

### 4.1 자체 합리적 판단으로 결정한 사항
1. **런타임 AI API 미탑재**: 과제 취지(AI 도구를 활용한 개발)에 맞춰, 런타임에는 토큰 비용과 지연시간이 없는 **정적 데이터 기반 온디바이스 OCR + Cloudflare 스트리밍**으로 확정.
2. **이미지 용량 해결**: 500~1,000장의 이미지를 앱에 직접 번들링하지 않고, **WebP 압축 + Cloudflare R2 무료 티어(Egress 무료)**를 연동하는 구조로 설계.
3. **학습 UX**: 틴더 스와이프와 3D 카드 플립을 결합하여, 단순 열람이 아닌 **유추 → 확인 → 분류**의 능동적 학습 구조 정립.

### 4.2 확인이 필요한 질문 (Clarification)
1. **지원 언어 범위**: 현재 기본 다국어로 [영어, 일본어, 중국어 간체] 3개 국어를 상정했습니다. 추가로 베트남어 등 다른 언어가 필요하신가요?
2. **초기 프로토타입 데이터 규모**: 최종 500~1,000장 전개 전, 초기 개발 및 테스트용 샘플 데이터로 몇 개(예: 30~50개)를 먼저 구축할까요?
