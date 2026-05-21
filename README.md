# ✈️ Aviation ATC Learner (가칭)

유튜브에 올라온 실제 항공 관제(ATC) 교신 내용을 활용하여, 예비 조종사 및 관제사를 위한 맞춤형 학습 자료(상황 요약, 대본, 핵심 표현)를 자동 생성해주는 웹 서비스입니다.

## 🌟 프로젝트 개요

실제 관제탑과 조종사의 교신 원본은 시각적 정보가 부족하고 내용이 복잡해 초보자가 학습하기 어렵습니다. 
본 프로젝트는 **사용자가 유튜브 링크를 입력하면**, 내부적으로 LLM을 활용하여 전처리를 수행한 뒤 교신 내용 텍스트화뿐만 아니라 **위성 지도를 활용한 상황 시각화**에 중점을 둔 핵심 학습 콘텐츠를 제공하는 것을 목표로 합니다.

1. **Interactive Map Visualization (위성 지도 시각화)**: 본 앱의 **핵심 기능**입니다. Mapbox 등의 위성 지도를 활용하여, 교신 내용에 등장하는 공항(예: JFK 공항)을 자동으로 추적해 화면에 띄우고, 활주로에서 벌어지는 상황을 3D 애니메이션으로 시각화하여 보여줍니다.
   - *예시 1*: 비행기가 활주로에 진입한다는 교신이 나오면, 비행기 모형이 해당 공항의 실제 활주로로 진입하는 애니메이션을 제공합니다.
   - *예시 2*: Fuel leak(연료 누출) 등 긴급 착륙 상황 시, 비행기가 활주로에 기름을 흘리며 들어오는 이펙트 등을 직관적으로 시각화합니다.
2. **Situation Description (상황 요약)**: 현재 교신이 어떤 상황에서 발생했는지 쉽게 풀어서 설명.
3. **Fictional Dialogue (교신 대본)**: 실제 또는 가상의 교신 내용을 텍스트화하여 흐름 파악.
4. **Key Expressions (핵심 표현)**: 교신에서 쓰인 주요 표현, 대체 가능한 표현, 그리고 **표준 관제 용어(Standard ATC Phraseology)** 정리.

## 🛠 기술 스택 (Tech Stack) 확정

유튜브 영상 처리, AI 모델(LLM) 연동을 다루면서 사용자에게는 즉각적이고 아름다운 UI를 제공하기 위해 '프론트엔드'와 '백엔드'를 명확히 분리하는 아키텍처를 추천합니다.

### Frontend (웹 페이지 UI)
- **Framework**: Next.js (React 기반) - SEO 최적화 및 빠른 페이지 로딩
- **Language**: TypeScript - 안정적이고 유지보수하기 쉬운 코드 작성
- **Styling**: Vanilla CSS (CSS Modules) - 순수 CSS를 활용하여 제약 없는 유연하고 미려한 디자인 구성 (글래스모피즘, 애니메이션 등 모던 UI 적용)
- **State Management**: Zustand 또는 React Context API
- **Map & 3D Visualization**: Mapbox GL JS (위성 지도 렌더링) 및 Three.js (비행기 모형, 활주로 이펙트 3D 애니메이션)

### Backend (AI 연동 및 데이터 처리)
- **Framework**: Python FastAPI - 빠르고 비동기 처리에 강하며 AI 생태계 및 자연어 처리(NLP) 라이브러리와 찰떡궁합
- **LLM API**: OpenAI API 또는 Google Gemini API - 자막 문맥 분석, 요약, 핵심 표현 추출
- **Library**: `youtube-transcript-api` - 유튜브 자막 자동 추출 라이브러리

### Database & Deployment
- **DB**: PostgreSQL (학습 기록, 단어장, 생성된 스크립트 저장용)
- **Hosting**: Vercel (Frontend), Render 또는 AWS (Backend)

---

## 📁 디렉토리 구조 (Folder Structure)

프로젝트는 프론트엔드와 백엔드를 나누는 모노레포(Monorepo) 형식이나 분리된 디렉토리 구조로 가져갑니다.

```text
pilot-project/
│
├── frontend/                  # 프론트엔드 영역 (Next.js)
│   ├── public/                # 정적 에셋 (이미지, 폰트, 아이콘 등)
│   ├── src/
│   │   ├── app/               # 페이지 라우팅 (Next.js App Router)
│   │   │   ├── page.tsx       # 메인 홈페이지 (유튜브 링크 입력창)
│   │   │   └── result/        # 분석 결과 출력 페이지
│   │   ├── components/        # 재사용 가능한 UI 컴포넌트
│   │   │   ├── VideoPlayer/   # 유튜브 영상 플레이어
│   │   │   ├── MapVisualizer/ # Mapbox 및 Three.js 기반 3D 애니메이션 뷰어 (핵심 컴포넌트)
│   │   │   ├── ScriptView/    # 대본 및 상황 요약 뷰어
│   │   │   └── ExpressionBox/ # 핵심 표현 및 표준 관제 용어 컴포넌트
│   │   ├── hooks/             # 커스텀 훅 (API 호출 및 로딩 상태 관리 등)
│   │   ├── services/          # 백엔드 통신 API 함수 모음
│   │   ├── styles/            # 전역 CSS 및 CSS Modules 파일 (미려한 UI/UX 구현)
│   │   └── types/             # TypeScript 인터페이스 및 타입 정의
│   ├── package.json
│   └── next.config.js
│
├── backend/                   # 백엔드 영역 (FastAPI)
│   ├── app/
│   │   ├── api/               # API 라우터 (엔드포인트)
│   │   │   └── routes/        # 유튜브 분석 요청, 히스토리 조회 API
│   │   ├── core/              # 설정 파일 (CORS, DB 연결, 환경 변수)
│   │   ├── services/          # 핵심 비즈니스 로직
│   │   │   ├── youtube.py     # 유튜브 자막 및 메타데이터 추출 로직
│   │   │   └── llm.py         # LLM 프롬프트 엔지니어링 및 응답 파싱 로직
│   │   ├── models/            # 데이터베이스 테이블 스키마 정의
│   │   ├── schemas/           # Pydantic을 활용한 입출력 데이터 검증
│   │   └── main.py            # FastAPI 애플리케이션 실행 진입점
│   ├── requirements.txt       # 파이썬 의존성 패키지 목록
│   └── .env.example           # 환경 변수 예시
│
└── README.md                  # 프로젝트 전체 개요 및 가이드 (현재 파일)
```

## 🚀 향후 개발 플로우 (Action Plan)

1. **AI 프롬프트 최적화**: 
   - 예시 데이터(JetBlue 2892)를 바탕으로 LLM이 완벽하게 3가지(요약, 대본, 핵심표현)를 JSON 형태로 반환하도록 프롬프트 테스트 및 구조화.
2. **백엔드 인프라 세팅**: 
   - FastAPI 서버를 올리고 유튜브 링크 -> 자막 추출 -> LLM 처리 -> JSON 반환의 파이프라인 개발.
3. **프론트엔드 UI 구축 및 시각화 적용**: 
   - 사용자 입력을 받는 랜딩 페이지 개발 (모던하고 시선을 사로잡는 애니메이션 적용).
   - Mapbox 연동을 통해 추출된 공항 데이터를 기반으로 위성 지도를 렌더링하고, 교신 상황(진입, 이머전시 등)에 맞는 3D 비행기 애니메이션 구현.
   - 지도와 함께 대본 및 핵심 표현을 직관적으로 보여주는 인터랙티브 결과 화면 구성.
4. **연동 및 개선**: 
   - 앞뒤 연동 테스트 후, 유저 데이터 저장 및 로그인 기능(선택 사항) 등 부가 기능 확장.
