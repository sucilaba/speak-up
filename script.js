// ==========================================
// 1. DATA: CHARACTERS & 6 HOBBY SCENARIOS
// ==========================================

const CHARACTERS = [
  { id: 'leo', name: 'Leo', avatar: '🦁', trait: 'Cheerful & Sporty' },
  { id: 'mia', name: 'Mia', avatar: '🐰', trait: 'Creative & Musical' },
  { id: 'max', name: 'Max', avatar: '🐼', trait: 'Friendly Bookworm' },
  { id: 'pip', name: 'Pip', avatar: '🦊', trait: 'Curious Explorer' }
];

const SITUATIONS = [
  {
    id: 'hobby-club',
    title: 'Hobby Club',
    icon: '🎨',
    focus: 'Talking about hobbies',
    bgColor: '#f3e7ff',
    questions: [
      {
        text: "Hi there! Welcome to the Hobby Club. What is your favorite hobby?",
        hints: ["🎨 drawing", "💃 dancing", "🍳 cooking", "📸 photography", "🎮 playing games"],
        starter: "My favorite hobby is __________."
      },
      {
        text: "That sounds awesome! Why do you like doing that hobby?",
        hints: ["😄 it is fun", "✨ it is exciting", "😌 it makes me happy", "🧠 I can learn new things"],
        starter: "I like it because __________."
      }
    ]
  },
  {
    id: 'school-library',
    title: 'School Library',
    icon: '📚',
    focus: 'Talking about reading preferences',
    bgColor: '#fff3b0',
    questions: [
      {
        text: "Shhh... welcome to the School Library! Do you like reading books?",
        hints: ["📖 yes, I love reading", "🦸 comic books", "🐉 adventure stories", "🔬 science books"],
        starter: "Yes, I like reading __________."
      },
      {
        text: "Ooh, nice choice! What is your favorite story or book about?",
        hints: ["🚀 space", "🦁 animals", "🪄 magic", "🏰 brave heroes"],
        starter: "My favorite book is about __________."
      }
    ]
  },
  {
    id: 'playground',
    title: 'Playground',
    icon: '⚽',
    focus: 'Talking about favorite sports',
    bgColor: '#caffbf',
    questions: [
      {
        text: "Let's play outside! What sport do you like to play?",
        hints: ["⚽ soccer", "🏀 basketball", "🏸 badminton", "🏊 swimming", "🚴 cycling"],
        starter: "I like to play __________."
      },
      {
        text: "Cool! Are you good at it, or do you play just for fun?",
        hints: ["🏆 I am good at it", "😄 I play for fun", "💪 I practice every week"],
        starter: "I play __________."
      }
    ]
  },
  {
    id: 'music-room',
    title: 'Music Room',
    icon: '🎸',
    focus: 'Talking about musical instruments',
    bgColor: '#ffc8dd',
    questions: [
      {
        text: "Welcome to the Music Room! What musical instrument do you like?",
        hints: ["🎸 guitar", "🎹 piano", "🥁 drums", "🎻 violin", "🎤 singing"],
        starter: "I like the __________."
      },
      {
        text: "Can you play any musical instrument, or would you like to learn one?",
        hints: ["🎶 I can play piano", "✨ I want to learn guitar", "🎵 I love listening to music"],
        starter: "I can play / I want to learn __________."
      }
    ]
  },
  {
    id: 'after-school',
    title: 'After-School Club',
    icon: '🕒',
    focus: 'Talking about when hobbies are done',
    bgColor: '#d8f3dc',
    questions: [
      {
        text: "School is over! When do you usually do your favorite hobby?",
        hints: ["☀️ after school", "🌙 in the evening", "📅 on weekends", "⏰ every day"],
        starter: "I usually do my hobby __________."
      },
      {
        text: "How many hours do you spend on your hobby?",
        hints: ["⏱️ one hour", "🕑 two hours", "⚡ thirty minutes"],
        starter: "I spend about __________."
      }
    ]
  },
  {
    id: 'weekend-meetup',
    title: 'Weekend Meetup',
    icon: '🤝',
    focus: 'Talking about who students do hobbies with',
    bgColor: '#fde4cf',
    questions: [
      {
        text: "Happy weekend! Who do you usually do your hobby with?",
        hints: ["👫 my best friend", "👨‍👩‍👧 my family", "👦 my brother or sister", "🙋 by myself"],
        starter: "I usually do my hobby with __________."
      },
      {
        text: "What fun activity do you do together?",
        hints: ["⚽ play sports together", "🎨 draw pictures", "🚴 ride bikes", "🎲 play board games"],
        starter: "Together, we __________."
      }
    ]
  }
];

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
let state = {
  selectedCharacter: null,
  currentSituation: null,
  currentQuestionIndex: 0,
  stars: 0,
  completedSituations: new Set(),
  isListening: false
};

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
const screens = {
  character: document.getElementById('screen-character'),
  situations: document.getElementById('screen-situations'),
  conversation: document.getElementById('screen-conversation'),
  reward: document.getElementById('screen-reward')
};

const characterGrid = document.getElementById('characterGrid');
const btnStartAdventure = document.getElementById('btnStartAdventure');
const situationGrid = document.getElementById('situationGrid');
const starCountEl = document.getElementById('starCount');
const buddyBadge = document.getElementById('buddyBadge');
const buddyBadgeAvatar = document.getElementById('buddyBadgeAvatar');
const buddyBadgeName = document.getElementById('buddyBadgeName');

// Conversation DOM
const conversationStage = document.getElementById('conversationStage');
const currentPlaceTitle = document.getElementById('currentPlaceTitle');
const progressDots = document.getElementById('progressDots');
const stageCharacterAvatar = document.getElementById('stageCharacterAvatar');
const stageCharacterName = document.getElementById('stageCharacterName');
const characterQuestion = document.getElementById('characterQuestion');
const vocabChips = document.getElementById('vocabChips');
const sentenceStarter = document.getElementById('sentenceStarter');
const transcriptText = document.getElementById('transcriptText');
const feedbackBanner = document.getElementById('feedbackBanner');
const btnMic = document.getElementById('btnMic');
const micLabel = document.getElementById('micLabel');
const btnRetry = document.getElementById('btnRetry');
const btnNextQuestion = document.getElementById('btnNextQuestion');
const browserWarning = document.getElementById('browserWarning');

// ==========================================
// 4. SPEECH SYNTHESIS (Character Voice)
// ==========================================
function speakText(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    // Hapus emoji sebelum dibacakan
    const cleanText = text.replace(/[\u{1F600}-\u{1F6FF}|\u{2600}-\u{26FF}|\u{1F300}-\u{1F5FF}|\u{1F900}-\u{1F9FF}]/gu, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-US';
    utterance.rate = 0.92; // Sedikit lebih lambat agar mudah dipahami siswa SD
    utterance.pitch = 1.15;
    window.speechSynthesis.speak(utterance);
  }
}

// ==========================================
// 5. SPEECH RECOGNITION (Student Mic Input)
// ==========================================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    state.isListening = true;
    btnMic.classList.add('listening');
    micLabel.textContent = 'Listening... Speak now!';
    transcriptText.innerHTML = '<span class="placeholder-text">Listening to your voice... 🎧</span>';
    feedbackBanner.style.display = 'none';
  };

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    transcriptText.textContent = `"${transcript}"`;

    if (event.results[0].isFinal) {
      handleSuccessfulSpeech(transcript);
    }
  };

  recognition.onerror = (event) => {
    stopListeningUI();
    if (event.error === 'no-speech') {
      transcriptText.innerHTML = '<span class="placeholder-text">I didn\'t hear anything. Tap the mic and try again! 😊</span>';
    } else {
      transcriptText.innerHTML = `<span class="placeholder-text">Mic notice: ${event.error}. Try again!</span>`;
    }
    btnRetry.style.display = 'inline-block';
  };

  recognition.onend = () => {
    stopListeningUI();
  };
} else {
  browserWarning.style.display = 'block';
  browserWarning.textContent = '⚠️ Your browser does not support Voice Input. Please use Google Chrome or Microsoft Edge.';
}

function stopListeningUI() {
  state.isListening = false;
  btnMic.classList.remove('listening');
  micLabel.textContent = 'Tap to Speak';
}

function handleSuccessfulSpeech(transcript) {
  const positiveResponses = [
    "🎉 Great job! That was wonderful!",
    "🌟 Awesome speaking! You sound great!",
    "👏 High five! Keep going!",
    "💫 Fantastic answer! Very clear!"
  ];
  const randomPraise = positiveResponses[Math.floor(Math.random() * positiveResponses.length)];
  
  feedbackBanner.textContent = randomPraise;
  feedbackBanner.style.display = 'block';
  btnRetry.style.display = 'inline-block';
  btnNextQuestion.style.display = 'inline-block';
  speakText("Great job!");
}

// ==========================================
// 6. RENDER & NAVIGATION FUNCTIONS
// ==========================================
function switchScreen(screenName) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[screenName].classList.add('active');
}

function renderCharacters() {
  characterGrid.innerHTML = '';
  CHARACTERS.forEach(char => {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.innerHTML = `
      <span class="char-emoji">${char.avatar}</span>
      <div class="char-name">${char.name}</div>
      <div class="char-trait">${char.trait}</div>
    `;
    card.addEventListener('click', () => {
      document.querySelectorAll('.character-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.selectedCharacter = char;
      btnStartAdventure.disabled = false;
      speakText(`Hi! I am ${char.name}!`);
    });
    characterGrid.appendChild(card);
  });
}

function renderSituations() {
  situationGrid.innerHTML = '';
  SITUATIONS.forEach(sit => {
    const isDone = state.completedSituations.has(sit.id);
    const card = document.createElement('div');
    card.className = 'situation-card';
    card.style.backgroundColor = sit.bgColor;
    card.innerHTML = `
      <span class="sit-badge">${isDone ? '⭐⭐⭐ Done' : '▶️ Play'}</span>
      <div>
        <div class="sit-icon">${sit.icon}</div>
        <div class="sit-title">${sit.title}</div>
      </div>
      <div class="sit-focus">${sit.focus}</div>
    `;
    card.addEventListener('click', () => startSituation(sit));
    situationGrid.appendChild(card);
  });
}

function startSituation(situation) {
  state.currentSituation = situation;
  state.currentQuestionIndex = 0;

  // Set visual tema tempat
  conversationStage.style.backgroundColor = situation.bgColor;
  currentPlaceTitle.textContent = `${situation.icon} ${situation.title}`;
  stageCharacterAvatar.textContent = state.selectedCharacter.avatar;
  stageCharacterName.textContent = state.selectedCharacter.name;

  loadQuestion();
  switchScreen('conversation');
}

function loadQuestion() {
  const sit = state.currentSituation;
  const qIndex = state.currentQuestionIndex;
  const questionObj = sit.questions[qIndex];

  // Update Progress Dots
  progressDots.innerHTML = '';
  sit.questions.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (idx < qIndex) dot.classList.add('done');
    if (idx === qIndex) dot.classList.add('active');
    progressDots.appendChild(dot);
  });

  // Set Pertanyaan & Scaffolds
  characterQuestion.textContent = questionObj.text;
  sentenceStarter.textContent = `"${questionObj.starter}"`;

  // Render Vocabulary Hints (bisa diklik untuk mendengar pengucapan)
  vocabChips.innerHTML = '';
  questionObj.hints.forEach(hint => {
    const chip = document.createElement('button');
    chip.className = 'vocab-chip';
    chip.textContent = hint;
    chip.title = 'Click to hear pronunciation';
    chip.addEventListener('click', () => speakText(hint));
    vocabChips.appendChild(chip);
  });

  // Reset Area Jawaban Siswa
  transcriptText.innerHTML = '<span class="placeholder-text">Tap the microphone and speak your answer! 🎙️</span>';
  feedbackBanner.style.display = 'none';
  btnRetry.style.display = 'none';
  btnNextQuestion.style.display = 'none';
  btnNextQuestion.textContent = (qIndex === sit.questions.length - 1) ? 'Finish! 🎉' : 'Next ➡️';

  // Karakter membacakan pertanyaan otomatis
  speakText(questionObj.text);
}

function completeSituation() {
  const sit = state.currentSituation;
  if (!state.completedSituations.has(sit.id)) {
    state.completedSituations.add(sit.id);
    state.stars += 3;
    starCountEl.textContent = state.stars;
  }

  document.getElementById('rewardMessage').textContent = 
    `You practiced speaking English at the ${sit.title}!`;
  document.getElementById('rewardBuddyAvatar').textContent = state.selectedCharacter.avatar;

  speakText("You did it! Amazing! You earned 3 stars!");
  switchScreen('reward');
}

// ==========================================
// 7. EVENT LISTENERS
// ==========================================
btnStartAdventure.addEventListener('click', () => {
  if (!state.selectedCharacter) return;
  buddyBadge.style.display = 'flex';
  buddyBadgeAvatar.textContent = state.selectedCharacter.avatar;
  buddyBadgeName.textContent = state.selectedCharacter.name;
  renderSituations();
  switchScreen('situations');
});

document.getElementById('btnChangeBuddy').addEventListener('click', () => {
  switchScreen('character');
});

document.getElementById('btnBackToMap').addEventListener('click', () => {
  window.speechSynthesis.cancel();
  renderSituations();
  switchScreen('situations');
});

document.getElementById('btnListenQuestion').addEventListener('click', () => {
  const qText = state.currentSituation.questions[state.currentQuestionIndex].text;
  speakText(qText);
});

btnMic.addEventListener('click', () => {
  if (!recognition) return;
  window.speechSynthesis.cancel();
  if (state.isListening) {
    recognition.stop();
  } else {
    recognition.start();
  }
});

btnRetry.addEventListener('click', () => {
  transcriptText.innerHTML = '<span class="placeholder-text">Tap the microphone and try again! 🎙️</span>';
  feedbackBanner.style.display = 'none';
  btnRetry.style.display = 'none';
  btnNextQuestion.style.display = 'none';
  if (recognition) recognition.start();
});

btnNextQuestion.addEventListener('click', () => {
  const totalQuestions = state.currentSituation.questions.length;
  if (state.currentQuestionIndex + 1 < totalQuestions) {
    state.currentQuestionIndex++;
    loadQuestion();
  } else {
    completeSituation();
  }
});

document.getElementById('btnPlayAgainSituation').addEventListener('click', () => {
  startSituation(state.currentSituation);
});

document.getElementById('btnChooseAnotherPlace').addEventListener('click', () => {
  renderSituations();
  switchScreen('situations');
});

// ==========================================
// 8. INITIALIZE APP
// ==========================================
renderCharacters();
