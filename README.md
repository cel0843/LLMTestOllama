# Local LLM Playground (Ollama + Node.js)

이 프로젝트는 로컬에서 실행되는 LLM(Ollama)을 Node.js + Express 서버와 연결하여, 웹 브라우저에서 채팅하듯이 사용할 수 있는 간단한 예제 프로젝트입니다.

## 🛠 기술 스택

- **Backend**: Node.js, Express
- **Frontend**: EJS, jQuery, CSS
- **AI Engine**: Ollama (Local LLM)
- **Model**: Llama 3 (8B)

## 📋 사전 요구 사항 (Prerequisites)

이 프로젝트를 실행하기 위해서는 다음 프로그램들이 설치되어 있어야 합니다.

1.  **Node.js**: [다운로드 링크](https://nodejs.org/) (v14 이상 권장)
2.  **Ollama**: [다운로드 링크](https://ollama.com/)
    - Windows 사용자는 설치 후 트레이 아이콘에서 실행 중인지 확인하세요.

## 🚀 설치 및 실행 방법 (How to Run)

### 1. 프로젝트 클론 및 의존성 설치

```bash
git clone https://github.com/cel0843/LLMTestOllama.git
cd LLMTestOllama
npm install
```

### 2. Ollama 모델 준비

Ollama가 설치되어 있다면, 터미널(PowerShell 또는 CMD)에서 다음 명령어를 입력하여 AI 모델을 다운로드합니다. (약 4.7GB)

```bash
ollama run llama3:8b
```
*다운로드가 완료되고 채팅 프롬프트(`>>>`)가 나오면 `/bye`를 입력하거나 창을 닫아도 됩니다. (백그라운드 서비스는 계속 실행됩니다.)*

### 3. 서버 실행

```bash
npm start
```

### 4. 사용하기

브라우저를 열고 다음 주소로 접속합니다:

👉 **http://localhost:3000**

- 채팅창에 질문을 입력하고 Enter 또는 전송 버튼을 누르세요.
- 첫 번째 답변은 모델을 메모리에 로딩하느라 시간이 조금 걸릴 수 있습니다.

## ⚠️ 트러블슈팅 (Troubleshooting)

**Q. "Error: Failed to communicate with server" 또는 "connect ECONNREFUSED" 에러가 발생해요.**
- Ollama가 실행 중인지 확인하세요. (작업 표시줄 트레이 아이콘 확인)
- Node.js 버전 문제로 `localhost` 인식이 안 될 경우, 코드에서 `127.0.0.1`로 변경되어 있는지 확인하세요. (현재 코드는 이미 적용되어 있습니다.)

**Q. 답변이 너무 느려요.**
- 로컬 PC의 GPU/CPU 성능에 따라 속도가 달라집니다.
- 다른 무거운 프로그램을 종료하고 다시 시도해보세요.

## � 프로젝트 구조

```
local-llm-playground/
├── app.js                  # Express 서버 진입점
├── package.json            # 프로젝트 설정 및 의존성
├── routes/
│   └── aiRouter.js         # AI 채팅 라우터
├── controllers/
│   └── aiController.js     # Ollama API 호출 로직
├── views/
│   ├── layout.ejs          # 공통 레이아웃
│   └── chat.ejs            # 채팅 화면 템플릿
└── public/
    ├── css/
    │   └── style.css       # 스타일 시트
    └── js/
        └── chat.js         # 프론트엔드 스크립트 (AJAX)
```
