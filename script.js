const supportStatus = document.getElementById('support-status');
const conversation = document.getElementById('conversation');
const startButton = document.getElementById('start-button');
const stopButton = document.getElementById('stop-button');
const sendButton = document.getElementById('send-button');
const questionInput = document.getElementById('question-input');
const listeningIndicator = document.getElementById('listening-indicator');

const answers = [
  {
    patterns: [/life story|life story in a few sentences|about your life/i],
    reply: "I'm M. Likith Harsha, a final-year Electrical Engineering student at IIT ISM Dhanbad. Along with my core studies, I've developed strong skills in data analytics, SQL, Python, and Power BI through internships and projects. I enjoy solving real-world problems using data and continuously learning new technologies."
  },
  {
    patterns: [/superpower|#1 superpower|greatest strength/i],
    reply: "My greatest strength is analytical thinking. I can break down complex problems, identify patterns, and develop practical, data-driven solutions."
  },
  {
    patterns: [/top 3 areas|areas you(?:'d| would) like to grow|grow in/i],
    reply: "I want to grow in AI and data engineering, strengthen my business understanding, and further improve my leadership and communication skills."
  },
  {
    patterns: [/misconception|coworkers.*misconception|people sometimes think|misunderstand/i],
    reply: "People sometimes think I'm quiet or reserved, but I prefer listening first and contributing thoughtful solutions once I fully understand the situation."
  },
  {
    patterns: [/push your boundaries|push your limits|boundaries and limits|challenge myself/i],
    reply: "I continuously challenge myself by learning new technologies, solving difficult problems, and taking on projects outside my academic specialization."
  },
  {
    patterns: [/hello|hi|hey/i],
    reply: "Hello! I’m VoiceBot Buddy, ready to listen and answer your question. Ask me anything from the example questions above."
  }
];

let recognition;
let listening = false;

function supportsVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  return Boolean(SpeechRecognition);
}

function supportsSpeechSynthesis() {
  return 'speechSynthesis' in window;
}

function updateStatus(text) {
  supportStatus.textContent = text;
}

function addMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.className = `message ${role}`;
  wrapper.innerHTML = `<strong>${role === 'user' ? 'You' : 'VoiceBot Buddy'}:</strong><div>${text}</div>`;
  conversation.appendChild(wrapper);
  conversation.scrollTop = conversation.scrollHeight;
}

function speak(text) {
  if (!supportsSpeechSynthesis()) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 1;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function findReply(question) {
  const normalized = question.trim();
  for (const item of answers) {
    for (const pattern of item.patterns) {
      if (pattern.test(normalized)) {
        return item.reply;
      }
    }
  }
  return "I’m here to help with the example questions shown above. Could you ask about my life story, my superpower, where I want to grow, what coworkers misunderstand, or how I push my boundaries?";
}

function handleQuestion(text) {
  if (!text.trim()) return;
  addMessage('user', text);

  const sendLocalReply = () => {
    const response = findReply(text);
    addMessage('assistant', response);
    speak(response);
  };

  if (window.fetch) {
    fetch('/api/answer', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ question: text })
    })
      .then((response) => response.json())
      .then((data) => {
        const response = data?.reply || findReply(text);
        addMessage('assistant', response);
        speak(response);
      })
      .catch(() => {
        sendLocalReply();
      });
  } else {
    sendLocalReply();
  }
}

function startListening() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    updateStatus('Speech recognition not supported in this browser');
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onstart = () => {
    listening = true;
    listeningIndicator.textContent = 'Listening...';
    startButton.disabled = true;
    stopButton.disabled = false;
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    handleQuestion(transcript);
  };

  recognition.onerror = (event) => {
    listeningIndicator.textContent = 'Voice recognition error';
    console.error('Speech recognition error', event.error);
  };

  recognition.onend = () => {
    listening = false;
    listeningIndicator.textContent = 'Not listening';
    startButton.disabled = false;
    stopButton.disabled = true;
  };

  recognition.start();
}

function stopListening() {
  if (recognition && listening) {
    recognition.stop();
  }
}

startButton.addEventListener('click', () => {
  startListening();
});

stopButton.addEventListener('click', () => {
  stopListening();
});

sendButton.addEventListener('click', () => {
  handleQuestion(questionInput.value);
  questionInput.value = '';
});

questionInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendButton.click();
  }
});

window.addEventListener('load', () => {
  if (supportsVoiceRecognition()) {
    updateStatus('Voice recognition ready');
  } else {
    updateStatus('Voice recognition unavailable');
    startButton.disabled = true;
    stopButton.disabled = true;
  }
  if (!supportsSpeechSynthesis()) {
    const note = document.createElement('p');
    note.textContent = 'Speech output is not available in this browser; text replies still work.';
    note.style.color = '#f3c976';
    document.querySelector('.notes-card').appendChild(note);
  }
});
