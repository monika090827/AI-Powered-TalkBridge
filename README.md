# 🌐 AI-Powered TalkBridge

**Breaking language barriers with an intelligent multilingual communication and learning experience.**

TalkBridge is a multilingual communication and language-learning assistant designed to help users communicate, understand different languages, explore word meanings, improve grammar, and interact with voice and image-based features through a single interface.

## ✨ Key Features

### 💬 1. Multilingual Chat
- Select source and target languages.
- Switch languages easily.
- Enter text and explore the translation workflow.
- Supports multiple languages, including Hindi, Kannada, Marathi, English, Tamil, and more.

### 📖 2. Dictionary Mode
- Enter a word to explore its meaning and translation.
- Designed for vocabulary building and language understanding.

### 🎓 3. AI Tutor
- Enter sentences for grammar-learning workflows.
- Designed to support sentence correction and language learning.

### 🎙️ 4. Voice Mode
- Enter text and listen to it using browser-based text-to-speech.
- Supports speech playback through the browser.

### 🖼️ 5. Image Q&A
- Upload an image.
- Preview the selected image.
- Designed for future image understanding and visual question-answering capabilities.

## 🛠️ Technology Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Languages:** JavaScript, HTML, CSS
- **Voice:** Browser Speech Synthesis API
- **Version Control:** Git and GitHub

## 🏗️ Proposed AI Architecture

The planned backend architecture will use a supervisor-based multi-agent approach.

The supervisor agent will coordinate specialized agents for:
- Translation
- Dictionary and vocabulary
- Grammar tutoring
- Speech-to-text
- Text-to-speech
- Image understanding

### Planned Technologies
- Python and FastAPI
- Google ADK
- Gemini / Vertex AI
- ChromaDB
- Google Cloud

*Note: These are planned integrations, not part of the current frontend implementation.*

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

Clone the repository:

```bash
git clone https://github.com/monika090827/AI-Powered-TalkBridge.git
```

Navigate to the frontend directory:

```bash
cd AI-Powered-TalkBridge/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 📌 Current Implementation Status

The current version is a frontend-only interactive prototype.

- Responsive application interface
- Five functional navigation modes
- Language selection and swapping
- Demo responses for chat, dictionary, and tutor workflows
- Browser-based text-to-speech
- Image upload and preview

**Important:** Chat, dictionary, and tutor responses are demo placeholders. Actual AI translation, grammar analysis, dictionary lookup, speech recognition, and image understanding require future backend/API integration.

## 🔮 Future Enhancements

- Integrate Google ADK-based multi-agent orchestration.
- Build Python FastAPI backend services.
- Add real-time AI-powered multilingual translation.
- Implement speech-to-text functionality.
- Integrate AI-powered image understanding.
- Add conversation history and user profiles.
- Deploy the application on Google Cloud.

## 👩‍💻 Author

**Monika Gupta**

Generative AI Engineer | Python | Agentic AI | RAG | Google Cloud

---

⭐ If you find this project interesting, feel free to explore the repository and follow its development.