// ==========================================
// 1. DATA: CHARACTERS & 6 HOBBY SCENARIOS + WORD BANK
// ==========================================

const CHARACTERS = [
  { id: 'leo', name: 'Leo', avatar: '🦁', trait: 'Cheerful & Sporty', frameBg: '#fef3c7' },
  { id: 'mia', name: 'Mia', avatar: '🐰', trait: 'Creative & Musical', frameBg: '#ffe4e6' },
  { id: 'max', name: 'Max', avatar: '🐼', trait: 'Friendly Bookworm', frameBg: '#e0f2fe' },
  { id: 'pip', name: 'Pip', avatar: '🦊', trait: 'Curious Explorer', frameBg: '#f3e8ff' }
];

const SITUATIONS = [
  {
    id: 'hobby-club',
    title: 'Hobby Club',
    icon: '🎨',
    focus: 'Talking about hobbies',
    bgColor: '#f3e7ff',
    wordBank: [
      {
        category: 'Fun Hobbies',
        words: [
          { icon: '🎨', text: 'drawing' },
          { icon: '💃', text: 'dancing' },
          { icon: '🍳', text: 'cooking' },
          { icon: '📸', text: 'taking photos' }
        ]
      },
      {
        category: 'Feelings & Reasons',
        words: [
          { icon: '😄', text: 'fun' },
          { icon: '✨', text: 'exciting' },
          { icon: '😌', text: 'relaxing' },
          { icon: '❤️', text: 'happy' }
        ]
      },
      {
        category: 'Useful Words',
        words: [
          { icon: '⭐', text: 'favorite' },
          { icon: '💡', text: 'because' },
          { icon: '👍', text: 'I like' }
        ]
      }
    ],
    questions: [
      {
        text: "Hi there! Welcome to the Hobby Club. What is your favorite hobby?",
        hints: ["🎨 drawing", "💃 dancing", "🍳 cooking", "📸 taking photos"],
        starter: "My favorite hobby is __________."
      },
      {
        text: "That sounds awesome! Why do you like doing that hobby?",
        hints: ["😄 it is fun", "✨ it is exciting", "😌 it is relaxing"],
        starter: "I like it because __________."
      }
    ]
  },
  {
    id: 'school-library',
    title: 'School Library',
    icon: '📚',
    focus: 'Talking about reading preferences',
    bgColor: '#fef9c3',
    wordBank: [
      {
        category: 'Types of Books',
        words: [
          { icon: '🦸', text: 'comic books' },
          { icon: '🐉', text: 'storybooks' },
          { icon: '🔬', text: 'science books' },
          { icon: '📰', text: 'magazines' }
        ]
      },
      {
        category: 'Book Topics',
        words: [
          { icon: '🚀', text: 'space' },
          { icon: '🦁', text: 'animals' },
          { icon: '🪄', text: 'magic' },
          { icon: '🏰', text: 'adventure' }
        ]
      }
    ],
    questions: [
      {
        text: "Welcome to the School Library! What kind of books do you like reading?",
        hints: ["🦸 comic books", "🐉 storybooks", "🔬 science books"],
        starter: "I like reading __________."
      },
      {
        text: "Nice choice! What is your favorite story about?",
        hints: ["🚀 space", "🦁 animals", "🪄 magic", "🏰 adventure"],
        starter: "My favorite story is about __________."
      }
    ]
  },
  {
    id: 'playground',
    title: 'Playground',
    icon: '⚽',
    focus: 'Talking about favorite sports',
    bgColor: '#dcfce7',
    wordBank: [
      {
        category: 'Popular Sports',
        words: [
          { icon: '⚽', text: 'soccer' },
          { icon: '🏀', text: 'basketball' },
          { icon: '🏸', text: 'badminton' },
          { icon: '🏊', text: 'swimming' },
          { icon: '🚴', text: 'cycling' }
        ]
      },
      {
        category: 'Action & Skill',
        words: [
          { icon: '🏆', text: 'good at it' },
          { icon: '😄', text: 'just for fun' },
          { icon: '💪', text: 'practice' }
        ]
      }
    ],
    questions: [
      {
        text: "Let's play outside! What sport do you like to play?",
        hints: ["⚽ soccer", "🏀 basketball", "🏸 badminton", "🏊 swimming"],
        starter: "I like to play __________."
      },
      {
        text: "Cool! Are you good at it, or do you play just for fun?",
        hints: ["🏆 I am good at it", "😄 I play just for fun"],
        starter: "I __________."
      }
    ]
  },
  {
    id: 'music-room',
    title: 'Music Room',
    icon: '🎸',
    focus: 'Talking about musical instruments',
    bgColor: '#ffe4e6',
    wordBank: [
      {
        category: 'Musical Instruments',
        words: [
          { icon: '🎸', text: 'guitar' },
          { icon: '🎹', text: 'piano' },
          { icon: '🥁', text: 'drums' },
          { icon: '🎻', text: 'violin' },
          { icon: '🪈', text: 'flute' }
        ]
      },
      {
        category: 'Music Actions',
        words: [
          { icon: '🎶', text: 'play music' },
          { icon: '🎤', text: 'sing songs' },
          { icon: '🎧', text: 'listen to music' }
        ]
      }
    ],
    questions: [
      {
        text: "Welcome to the Music Room! What musical instrument do you like?",
        hints: ["🎸 guitar", "🎹 piano", "🥁 drums", "🎻 violin"],
        starter: "I like the __________."
      },
      {
        text: "Can you play an instrument, or do you like singing?",
        hints: ["🎹 I can play piano", "🎤 I like singing", "✨ I want to learn guitar"],
        starter: "__________."
      }
    ]
  },
  {
    id: 'after-school',
    title: 'After-School Club',
    icon: '🕒',
    focus: 'Talking about when hobbies are done',
    bgColor: '#e0f2fe',
    wordBank: [
      {
        category: 'Time of Day',
        words: [
          { icon: '☀️', text: 'after school' },
          { icon: '🌤️', text: 'in the afternoon' },
          { icon: '🌙', text: 'in the evening' }
        ]
      },
      {
        category: 'Days & Frequency',
        words: [
          { icon: '📅', text: 'on weekends' },
          { icon: '⏰', text: 'every day' },
          { icon: '🗓️', text: 'on Sundays' }
        ]
      }
    ],
    questions: [
      {
        text: "School is over! When do you usually do your favorite hobby?",
        hints: ["☀️ after school", "🌙 in the evening", "📅 on weekends", "⏰ every day"],
        starter: "I usually do my hobby __________."
      },
      {
        text: "How long do you usually spend on your hobby?",
        hints: ["⏱️ thirty minutes", "🕑 one hour", "🕒 two hours"],
        starter: "I spend about __________."
      }
    ]
  },
  {
    id: 'weekend-meetup',
    title: 'Weekend Meetup',
    icon: '🤝',
    focus: 'Talking about who students do hobbies with',
    bgColor: '#ffedd5',
    wordBank: [
      {
        category: 'People',
        words: [
          { icon: '👫', text: 'my best friend' },
          { icon: '👨‍👩‍👧', text: 'my family' },
          { icon: '👦', text: 'my brother' },
          { icon: '👧', text: 'my sister' },
          { icon: '🙋', text: 'by myself' }
        ]
      },
      {
        category: 'Together Activities',
        words: [
          { icon: '🎲', text: 'play games' },
          { icon: '🚴', text: 'ride bikes' },
          { icon: '🎨', text: 'draw pictures' }
        ]
      }
    ],
    questions: [
      {
        text: "Happy weekend! Who do you usually do your hobby with?",
        hints: ["👫 my best friend", "👨‍👩‍👧 my family", "👦 my brother", "🙋 by myself"],
        starter: "I usually do my hobby with __________."
      },
      {
        text: "What fun activity do you do together?",
        hints: ["🎲 play games", "🚴 ride bikes", "🎨 draw pictures"],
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
  wordbank: document.getElementById('screen-wordbank'),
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

// Word Bank DOM
const wbPlaceBadge = document.getElementById('wbPlaceBadge');
const wbSpeechBubble = document.getElementById('wbSpeechBubble');
const wbCharacterFrame = document.getElementById('wbCharacterFrame');
const wbCharacterAvatar = document.getElementById('wbCharacterAvatar');
const wbCategoriesContainer = document.getElementById('wbCategoriesContainer');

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
// 4. CLEAN WORD PRONUNCIATION (Hanya di Word Bank & Hints)
// ==========================================
let preferredVoice = null;

function loadCleanEnglishVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  // Prioritaskan suara English yang natural & lembut (misal Google US English / Samantha / Zira)
  preferredVoice =
    voices.find(v => v.name.includes('Google US English')) ||
    voices.find(v => v.name.includes('Samantha')) ||
    voices.find(v => v.name.includes('Zira')) ||
    voices.find(v => v.lang.startsWith('en-US')) ||
    voices.find(v => v.lang.startsWith('en'));
}

if ('speechSynthesis' in window) {
  loadCleanEnglishVoice();
  window.speechSynthesis.onvoiceschanged = loadCleanEnglishVoice;
}

function speakWord(rawText, pillElement = null) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  // Bersihkan emoji agar hanya kata bahasa Inggris yang dibaca
  const cleanText = rawText
    .replace(/[\u{1F300}-\u{1FAFF}|\u{2600}-\u{27BF}]/gu, '')
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'en-US';
  if (preferredVoice) utterance.voice = preferredVoice;
  utterance.rate = 0.9; // Jelas untuk pelafalan kosakata
  utterance.pitch = 1.05;

  if (pillElement) {
    pillElement.classList.add('speaking');
    utterance.onend = () => pillElement.classList.remove('speaking');
  }

  window.speechSynthesis.speak(utterance);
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
      handleSuccessfulSpeech();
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
  browserWarning.textContent = '⚠️ Browser kamu tidak mendukung Voice Input. Gunakan Google Chrome atau Microsoft Edge.';
}

function stopListeningUI() {
  state.isListening = false;
  btnMic.classList.remove('listening');
  micLabel.textContent = 'Tap to Speak';
}

function handleSuccessfulSpeech() {
  const positiveResponses = [
    "🎉 Great job! That was wonderful!",
    "🌟 Awesome speaking! You sound great!",
    "👏 High five! Keep going!",
    "💫 Fantastic answer! Very clear!"
  ];
  feedbackBanner.textContent = positiveResponses[Math.floor(Math.random() * positiveResponses.length)];
  feedbackBanner.style.display = 'block';
  btnRetry.style.display = 'inline-block';
  btnNextQuestion.style.display = 'inline-block';
}

// ==========================================
// 6. RENDER & NAVIGATION FUNCTIONS
// ==========================================
function switchScreen(screenName) {
  window.speechSynthesis.cancel();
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
    card.addEventListener('click', () => openWordBank(sit));
    situationGrid.appendChild(card);
  });
}

// LANGKAH 1 DARI 2: BUKA WORD BANK (MATERI DULU)
function openWordBank(situation) {
  state.currentSituation = situation;
  const buddy = state.selectedCharacter;

  wbPlaceBadge.textContent = `${situation.icon} ${situation.title}`;
  wbSpeechBubble.textContent = `Hi, I'm ${buddy.name}! Pelajari kata-kata ini dulu, ya.`;
  wbCharacterAvatar.textContent = buddy.avatar;
  wbCharacterFrame.style.backgroundColor = buddy.frameBg;

  wbCategoriesContainer.innerHTML = '';
  situation.wordBank.forEach(group => {
    const groupDiv = document.createElement('div');
    groupDiv.innerHTML = `<div class="wb-category-title">${group.category}</div>`;

    const rowDiv = document.createElement('div');
    rowDiv.className = 'wb-word-row';

    group.words.forEach(wordObj => {
      const pill = document.createElement('button');
      pill.className = 'wb-word-pill';
      pill.innerHTML = `
        <span>${wordObj.icon}</span>
        <span>${wordObj.text}</span>
        <span class="speaker-icon">🔊</span>
      `;
      pill.addEventListener('click', () => speakWord(wordObj.text, pill));
      rowDiv.appendChild(pill);
    });

    groupDiv.appendChild(rowDiv);
    wbCategoriesContainer.appendChild(groupDiv);
  });

  switchScreen('wordbank');
}

// LANGKAH 2 DARI 2: MULAI PERCAKAPAN (TANPA SUARA ROBOT KARAKTER)
function startConversation() {
  const situation = state.currentSituation;
  state.currentQuestionIndex = 0;

  conversationStage.style.backgroundColor = situation.bgColor;
  currentPlaceTitle.textContent = `${situation.icon} ${situation.title}`;
  stageCharacterAvatar.textContent = state.selectedCharacter.avatar;
  stageCharacterAvatar.style.backgroundColor = state.selectedCharacter.frameBg;
  stageCharacterName.textContent = state.selectedCharacter.name;

  loadQuestion();
  switchScreen('conversation');
}

function loadQuestion() {
  const sit = state.currentSituation;
  const qIndex = state.currentQuestionIndex;
  const questionObj = sit.questions[qIndex];

  progressDots.innerHTML = '';
  sit.questions.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (idx < qIndex) dot.classList.add('done');
    if (idx === qIndex) dot.classList.add('active');
    progressDots.appendChild(dot);
  });

  // Tampilkan pertanyaan karakter (teks saja, tanpa suara robot)
  characterQuestion.textContent = questionObj.text;
  sentenceStarter.textContent = `"${questionObj.starter}"`;

  // Hints tetap bisa diklik untuk mendengar pelafalan kata
  vocabChips.innerHTML = '';
  questionObj.hints.forEach(hint => {
    const chip = document.createElement('button');
    chip.className = 'vocab-chip';
    chip.textContent = `${hint} 🔊`;
    chip.title = 'Klik untuk mendengar cara baca';
    chip.addEventListener('click', () => speakWord(hint));
    vocabChips.appendChild(chip);
  });

  transcriptText.innerHTML = '<span class="placeholder-text">Tap the microphone and speak your answer! 🎙️</span>';
  feedbackBanner.style.display = 'none';
  btnRetry.style.display = 'none';
  btnNextQuestion.style.display = 'none';
  btnNextQuestion.textContent = (qIndex === sit.questions.length - 1) ? 'Finish! 🎉' : 'Next ➡️';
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

document.getElementById('btnWbBackToMap').addEventListener('click', () => {
  renderSituations();
  switchScreen('situations');
});

document.getElementById('btnProceedToSpeak').addEventListener('click', () => {
  startConversation();
});

document.getElementById('btnBackToWordBank').addEventListener('click', () => {
  openWordBank(state.currentSituation);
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
  openWordBank(state.currentSituation);
});

document.getElementById('btnChooseAnotherPlace').addEventListener('click', () => {
  renderSituations();
  switchScreen('situations');
});

// ==========================================
// 8. INITIALIZE APP
// ==========================================
renderCharacters();
