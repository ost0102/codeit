# CodeIt - Next.js + TypeScript 프로젝트

CodeIt은 **Next.js 14**, **React 18**, **TypeScript**를 기반으로 한 모던 웹 애플리케이션입니다. 효율적인 상태 관리와 최적화된 성능을 제공하는 아이템 관리 플랫폼입니다.

## 📋 프로젝트 개요

이 프로젝트는 다음과 같은 기능을 포함하고 있습니다:

- **아이템 목록 조회** - 등록된 모든 아이템을 한눈에 확인
- **아이템 상세 정보** - 개별 아이템의 상세 내용 확인 및 관리
- **반응형 디자인** - 데스크톱과 모바일 환경에서 최적화된 UI
- **TypeScript** - 타입 안정성을 통한 개발 생산성 향상
- **App Router** - Next.js 최신 라우팅 시스템 사용


### 필수 요구사항

- **Node.js** 16.x 이상
- **npm** 또는 **yarn**


## 📁 폴더 구조

```
codeit/
├── app/                           # Next.js App Router 메인 디렉토리
│   ├── layout.tsx                 # 루트 레이아웃 컴포넌트
│   ├── page.tsx                   # 홈페이지
│   ├── components/                # 공용 컴포넌트
│   │   └── Header.tsx             # 헤더 컴포넌트
│   └── items/                     # 아이템 관련 페이지
│       ├── page.tsx               # 아이템 목록 페이지
│       └── [itemId]/              # 동적 라우팅
│           ├── page.tsx           # 아이템 상세 페이지
│           └── ItemDetail.tsx      # 아이템 상세 컴포넌트
├── public/                        # 정적 리소스
│   ├── fonts/                     # 웹 폰트
│   │   ├── NanumSquareR.otf       # 나눔스퀘어 Regular
│   │   └── NanumSquareB.otf       # 나눔스퀘어 Bold
│   └── images/                    # 아이콘 및 이미지
│       ├── logo.png               # 로고
│       ├── todo.png               # 할일 아이콘
│       ├── done.png               # 완료 아이콘
│       ├── add.png                # 추가 아이콘
│       └── ...                    # 기타 이미지
├── styles/                        # 전역 스타일
│   └── globals.css                # 전역 CSS
├── tsconfig.json                  # TypeScript 설정
├── next.config.mjs                # Next.js 설정
└── package.json                   # 프로젝트 의존성

```

## 🛠️ 주요 기술 스택

| 기술 | 버전 | 설명 |
| **Next.js** | 14.2.5 | React 프레임워크 |
| **React** | 18.3.1 | UI 라이브러리 |
| **TypeScript** | 5.6.3 | 타입 안정성 |
| **Node.js** | 20.14.2+ | JavaScript 런타임 |
| **ESLint** | 8.57.0 | 코드 린팅 도구 |

## 📦 사용 가능한 스크립트

### 개발 모드

npm run dev

- 개발 서버를 실행하고 코드 변경사항을 실시간으로 반영합니다.
- Hot Module Replacement(HMR)가 활성화되어 있습니다.

### 프로덕션 빌드
npm run build
- 프로덕션용 최적화된 빌드를 생성합니다.
- `.next` 폴더에 빌드 결과물이 저장됩니다.

### 프로덕션 서버 실행
npm start
- 빌드된 프로덕션 애플리케이션을 실행합니다.
- `npm run build`를 먼저 실행해야 합니다.

### 린트 검사
npm run lint
- ESLint를 사용하여 코드 품질을 검사합니다.
- 코딩 컨벤션 위반을 감지합니다.

## 🎯 주요 페이지 및 라우트

| 라우트 | 설명 |
| `/` | 홈페이지 |
| `/items` | 아이템 목록 페이지 |
| `/items/[itemId]` | 아이템 상세 페이지 |

## 💡 개발 팁

### 새로운 페이지 추가
1. `app` 폴더 내에 새 폴더 생성
2. `page.tsx` 파일 생성
3. React 컴포넌트 작성

### 새로운 컴포넌트 추가
1. `app/components` 폴더에 새 파일 생성 (예: `NewComponent.tsx`)
2. 필요한 컴포넌트 작성

### 스타일 추가
- 전역 스타일: `styles/globals.css`에 추가
- 컴포넌트별 스타일: CSS Modules 또는 인라인 스타일 사용

## 🔧 환경 설정

### TypeScript 설정
- `tsconfig.json`에서 TypeScript 컴파일러 옵션을 커스터마이징할 수 있습니다.

### Next.js 설정
- `next.config.mjs`에서 Next.js 관련 설정을 변경할 수 있습니다.