import { useState } from "react";
import "./App.css";

function App() {
  const [activeMode, setActiveMode] = useState("Chat");
  const [fromLanguage, setFromLanguage] = useState("Hindi");
  const [toLanguage, setToLanguage] = useState("Kannada");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const languages = [
  "Hindi",
  "Kannada",
  "Marathi",
  "English",
  "Tamil",
  "Telugu",
  "Bengali",
  "Gujarati",
  "French",
  "Spanish"
];

const swapLanguages = () => {
  setFromLanguage(toLanguage);
  setToLanguage(fromLanguage);
  setResponse("");
};

const handleSend = () => {
  if (!message.trim()) return;

  setResponse(
    `Demo response: Your message from ${fromLanguage} to ${toLanguage} is ready for AI translation.`
  );
};

const [dictionaryWord, setDictionaryWord] = useState("");
const [dictionaryResult, setDictionaryResult] = useState("");
const [tutorText, setTutorText] = useState("");
const [tutorResult, setTutorResult] = useState("");

const [voiceText, setVoiceText] = useState("");
const [selectedImage, setSelectedImage] = useState(null);

const handleImageUpload = (e) => {
  const file = e.target.files[0];

  if (file) {
    setSelectedImage(URL.createObjectURL(file));
  }
};

const handleSpeak = () => {
  if (!voiceText.trim()) return;

  const speech = new SpeechSynthesisUtterance(voiceText);
  window.speechSynthesis.speak(speech);
};

const handleTutor = () => {
  if (!tutorText.trim()) return;

  setTutorResult(
    `Demo: Your sentence "${tutorText}" is ready for grammar correction and learning feedback.`
  );
};
const handleDictionary = () => {
  if (!dictionaryWord.trim()) return;

  setDictionaryResult(
    `Demo: "${dictionaryWord}" meaning and translation will appear here.`
  );
};

  const modes = [
    { name: "Chat", icon: "💬", description: "Talk in any language" },
    { name: "Dictionary", icon: "📖", description: "Discover word meanings" },
    { name: "AI Tutor", icon: "🎓", description: "Learn languages easily" },
    { name: "Voice", icon: "🎙️", description: "Speak and listen" },
    { name: "Image Q&A", icon: "🖼️", description: "Understand images" },
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">🌐 TalkBridge</div>
        <p className="tagline">Your AI Language Companion</p>

        <p className="menu-heading">WORKSPACE</p>

        {modes.map((mode) => (
          <button
            key={mode.name}
            className={`nav-item ${activeMode === mode.name ? "active" : ""}`}
            onClick={() => setActiveMode(mode.name)}
          >
            <span>{mode.icon}</span>
            {mode.name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="profile-avatar">MG</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal Assistant</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>AI Powered Multilingual Assistant</span>
          <span className="status">● AI Workspace</span>
        </header>

        <section className="welcome">
          <span className="welcome-label">BREAK LANGUAGE BARRIERS</span>
          <h1>Every language has a story.<br />
            <span>Let's understand yours.</span>
          </h1>
          <p>
            Translate, communicate and learn languages with your
            intelligent multilingual companion.
          </p>
        </section>

        <section className="mode-section">
          <div className="section-title">
            <h2>Explore TalkBridge</h2>
            <p>Choose how you want to communicate today.</p>
          </div>

          <div className="mode-grid">
            {modes.map((mode) => (
              <button
                key={mode.name}
                className={`mode-card ${activeMode === mode.name ? "selected" : ""}`}
                onClick={() => setActiveMode(mode.name)}
              >
                <span className="mode-icon">{mode.icon}</span>
                <h3>{mode.name}</h3>
                <p>{mode.description}</p>
                <span className="arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="workspace">
          {activeMode === "Dictionary" && (
  <div className="dictionary-section">
    <h3>📖 Explore Dictionary</h3>
    <p>Enter a word to discover its meaning and translation.</p>

    <input
      type="text"
      placeholder="Enter a word..."
      value={dictionaryWord}
      onChange={(e) => setDictionaryWord(e.target.value)}
    />

    <button
      className="send-button"
      onClick={handleDictionary}
    >
      Find Meaning →
    </button>

    {dictionaryResult && (
      <div className="response-box">
        <strong>Dictionary Result</strong>
        <p>{dictionaryResult}</p>
      </div>
    )}
  </div>
)}

{activeMode === "AI Tutor" && (
  <div className="dictionary-section">
    <h3>🎓 AI Language Tutor</h3>
    <p>Enter a sentence to practice grammar and improve your language skills.</p>

    <textarea
      placeholder="Type your sentence here..."
      value={tutorText}
      onChange={(e) => setTutorText(e.target.value)}
    />

    <button className="send-button" onClick={handleTutor}>
      Check My Sentence →
    </button>

    {tutorResult && (
      <div className="response-box">
        <strong>AI Tutor Feedback</strong>
        <p>{tutorResult}</p>
      </div>
    )}
  </div>
)}

{activeMode === "Voice" && (
  <div className="dictionary-section">
    <h3>🎙️ TalkBridge Voice Assistant</h3>
    <p>Type your message and listen to it in spoken voice.</p>

    <textarea
      placeholder="Type something to speak..."
      value={voiceText}
      onChange={(e) => setVoiceText(e.target.value)}
    />

    <button className="send-button" onClick={handleSpeak}>
      🔊 Speak Now
    </button>
  </div>
)}

{activeMode === "Image Q&A" && (
  <div className="dictionary-section">
    <h3>🖼️ TalkBridge Image Assistant</h3>
    <p>Upload an image to explore and understand it.</p>

    <input
      type="file"
      accept="image/*"
      onChange={handleImageUpload}
    />

    {selectedImage && (
      <div className="response-box">
        <strong>Image Preview</strong>
        <img
          src={selectedImage}
          alt="Uploaded preview"
          style={{
            width: "100%",
            maxWidth: "350px",
            marginTop: "12px",
            borderRadius: "12px"
          }}
        />
      </div>
    )}

    <small className="demo-note">
      Image understanding · AI integration will be added later
    </small>
  </div>
)}
          <div>
            <span className="workspace-label">YOUR WORKSPACE</span>
            <h2>{activeMode} Mode</h2>
            <p>
              {activeMode === "Chat"
                ? "Start a multilingual conversation and connect without language barriers."
                : `Explore ${activeMode} features in your TalkBridge workspace.`}
            </p>
          </div>
{activeMode === "Chat" && ( 
  <>        
<div className="language-row">
  <div className="language-box">
    <small>FROM LANGUAGE</small>
    <select
      value={fromLanguage}
      onChange={(e) => setFromLanguage(e.target.value)}
    >
      {languages.map((language) => (
        <option key={language} value={language}>
          {language}
        </option>
      ))}
    </select>
  </div>

  <button className="swap" onClick={swapLanguages} type="button">
    ⇄
  </button>

  <div className="language-box">
    <small>TO LANGUAGE</small>
    <select
      value={toLanguage}
      onChange={(e) => setToLanguage(e.target.value)}
    >
      {languages.map((language) => (
        <option key={language} value={language}>
          {language}
        </option>
      ))}
    </select>
  </div>
</div>

          
<textarea
  placeholder={`Type something in ${fromLanguage}...`}
  value={message}
  onChange={(e) => setMessage(e.target.value)}
/>

<button className="send-button" onClick={handleSend}>
  Start Conversation <span>→</span>
</button>

{response && (
  <div className="response-box">
    <strong>TalkBridge Assistant</strong>
    <p>{response}</p>
  </div>
)}




          <small className="demo-note">
  Frontend demo · AI integrations will be added later
</small>
</>
)}
        </section>
      </main>
    </div>
  );
}


export default App;