// ==========================================
// 1. DATA: CHARACTERS & 6 HOBBY SCENARIOS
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
      }
    ],
    questions: [
      {
        text: "Hi! Welcome to the Hobby Club. What is your favorite hobby?",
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
// 2. CLASSROOM STATE & PROGRESS RECORDS
// ==========================================
let state = {
  selectedCharacter: null,
  currentStudentName: 'Student 1',
  currentSituation: null,
  currentQuestionIndex: 0,
  selectedRating: '🌟 Sangat Percaya Diri',
  isListening: false,
  records: JSON.parse(localStorage.getItem('speakup_class_records') || '[]')
};

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
const screens = {
  setup: document.getElementById('screen-setup'),
  situations: document.getElementById('screen-situations'),
  wordbank: document.getElementById('screen-wordbank'),
  conversation: document.getElementById('screen-conversation'),
  feedback: document.getElementById('screen-feedback')
};

const inputFirstStudent = document.getElementById('inputFirstStudent');
const characterGrid = document.getElementById('characterGrid');
const btnStartClass = document.getElementById('btnStartClass');
const activeStudentPill = document.getElementById('activeStudentPill');
const headerStudentName = document.getElementById('headerStudentName');
const recordCountEl = document.getElementById('recordCount');
const situationGrid = document.getElementById('situationGrid');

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
const stageStudentName = document.getElementById('stageStudentName');
const stageCharacterAvatar = document.getElementById('stageCharacterAvatar');
const stageCharacterName = document.getElementById('stageCharacterName');
const characterQuestion = document.getElementById('characterQuestion');
const vocabChips = document.getElementById('vocabChips');
const sentenceStarter = document.getElementById('sentenceStarter');
const transcriptText = document.getElementById('transcriptText');
const btnMic = document.getElementById('btnMic');
const micLabel = document.getElementById('micLabel');
const btnNextQuestion = document.getElementById('btnNextQuestion');
const browserWarning = document.getElementById('browserWarning');

// Evaluation DOM
const evalStudentName = document.getElementById('evalStudentName');
const teacherNoteInput = document.getElementById('teacherNoteInput');
const inputNextStudent = document.getElementById('inputNextStudent');

// Modal Records DOM
const modalRecords = document.getElementById('modal-records');
const recordTableBody = document.getElementById('recordTableBody');

// ==========================================
// 4. WORD PRONUNCIATION AUDIO (Khusus Materi)
// ==========================================
let preferredVoice = null;

function loadCleanEnglishVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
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

  const cleanText = rawText
    .replace(/[\u{1F300}-\u{1FAFF}|\u{2600}-\u{27BF}]/gu, '')
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'en-US';
  if (preferredVoice) utterance.voice = preferredVoice;
  utterance.rate = 0.9;
  utterance.pitch = 1.05;

  if (pillElement) {
    pillElement.classList.add('speaking');
    utterance.onend = () => pillElement.classList.remove('speaking');
  }

  window.speechSynthesis.speak(utterance);
}

// ==========================================
// 5. SPEECH RECOGNITION (Alat Bantu Opsional)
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
    micLabel.textContent = 'Mendengarkan...';
    transcriptText.innerHTML = '<span class="placeholder-text">Silakan siswa berbicara... 🎧</span>';
  };

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    transcriptText.textContent = `"${transcript}"`;
  };

  recognition.onerror = (event) => {
    stopListeningUI();
    transcriptText.innerHTML = `<span class="placeholder-text">Mic tidak menangkap suara (${event.error}). Guru tetap dapat menilai secara langsung!</span>`;
  };

  recognition.onend = () => {
    stopListeningUI();
  };
} else {
  browserWarning.style.display = 'block';
  browserWarning.textContent = 'ℹ️ Browser ini tidak mendukung Speech-to-Text. Guru tetap dapat menjalankan sesi berbicara secara langsung.';
}

function stopListeningUI() {
  state.isListening = false;
  btnMic.classList.remove('listening');
  micLabel.textContent = 'Gunakan Mic Bantu';
}

// ==========================================
// 6. HELPER & NAVIGATION FUNCTIONS
// ==========================================
function switchScreen(screenName) {
  window.speechSynthesis.cancel();
  if (recognition && state.isListening) recognition.stop();
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[screenName].classList.add('active');
}

function setActiveStudent(name) {
  const cleanName = name.trim() || `Student ${state.records.length + 1}`;
  state.currentStudentName = cleanName;
  activeStudentPill.style.display = 'inline-block';
  headerStudentName.textContent = cleanName;
  stageStudentName.textContent = cleanName;
  evalStudentName.textContent = cleanName;
}

function updateRecordUI() {
  recordCountEl.textContent = state.records.length;
  localStorage.setItem('speakup_class_records', JSON.stringify(state.records));

  if (state.records.length === 0) {
    recordTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b;">Belum ada catatan performa siswa.</td></tr>`;
    return;
  }

  recordTableBody.innerHTML = '';
  state.records.forEach((rec, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td><strong>${rec.studentName}</strong></td>
      <td>${rec.situation}</td>
      <td>${rec.rating}</td>
      <td>${rec.note || '-'}</td>
    `;
    recordTableBody.appendChild(tr);
  });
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
      btnStartClass.disabled = false;
    });
    characterGrid.appendChild(card);
  });
}

function renderSituations() {
  situationGrid.innerHTML = '';
  SITUATIONS.forEach(sit => {
    const practicedCount = state.records.filter(r => r.situation === sit.title).length;
    const card = document.createElement('div');
    card.className = 'situation-card';
    card.style.backgroundColor = sit.bgColor;
    card.innerHTML = `
      <span class="sit-badge">${practicedCount > 0 ? `👥 ${practicedCount} Siswa` : '▶️ Pilih'}</span>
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

// LANGKAH 1 DARI 2: WORD BANK (MATERI BERSAMA KELAS)
function openWordBank(situation) {
  state.currentSituation = situation;
  const buddy = state.selectedCharacter;

  wbPlaceBadge.textContent = `${situation.icon} ${situation.title}`;
  wbSpeechBubble.textContent = `Hi class! Mari kita pelajari kata-kata ini bersama dulu, ya.`;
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

// LANGKAH 2 DARI 2: GUIDED SPEAKING PRACTICE
function startConversation() {
  const situation = state.currentSituation;
  state.currentQuestionIndex = 0;

  conversationStage.style.backgroundColor = situation.bgColor;
  currentPlaceTitle.textContent = `${situation.icon} ${situation.title}`;
  stageCharacterAvatar.textContent = state.selectedCharacter.avatar;
  stageCharacterAvatar.style.backgroundColor = state.selectedCharacter.frameBg;
  stageCharacterName.textContent = state.selectedCharacter.name;
  stageStudentName.textContent = state.currentStudentName;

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

  characterQuestion.textContent = questionObj.text;
  sentenceStarter.textContent = `"${questionObj.starter}"`;

  vocabChips.innerHTML = '';
  questionObj.hints.forEach(hint => {
    const chip = document.createElement('button');
    chip.className = 'vocab-chip';
    chip.textContent = `${hint} 🔊`;
    chip.title = 'Klik untuk mendengar cara baca';
    chip.addEventListener('click', () => speakWord(hint));
    vocabChips.appendChild(chip);
  });

  transcriptText.innerHTML = '<span class="placeholder-text">Klik mikrofon sebagai alat bantu transkrip, atau siswa langsung berbicara di depan kelas.</span>';
  btnNextQuestion.textContent = (qIndex === sit.questions.length - 1) ? 'Selesai & Beri Evaluasi ✅' : 'Pertanyaan Berikutnya ➡️';
}

function openTeacherEvaluation() {
  evalStudentName.textContent = state.currentStudentName;
  teacherNoteInput.value = '';
  inputNextStudent.value = '';
  switchScreen('feedback');
}

function saveCurrentStudentRecord() {
  state.records.push({
    studentName: state.currentStudentName,
    situation: state.currentSituation.title,
    rating: state.selectedRating,
    note: teacherNoteInput.value.trim(),
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  updateRecordUI();
}

// ==========================================
// 7. EVENT LISTENERS
// ==========================================
btnStartClass.addEventListener('click', () => {
  if (!state.selectedCharacter) return;
  setActiveStudent(inputFirstStudent.value);
  renderSituations();
  switchScreen('situations');
});

document.getElementById('btnBackToSetup').addEventListener('click', () => {
  switchScreen('setup');
});

document.getElementById('btnQuickSwitchStudent').addEventListener('click', () => {
  const newName = prompt('Masukkan nama siswa yang akan maju:', state.currentStudentName);
  if (newName !== null && newName.trim() !== '') {
    setActiveStudent(newName);
  }
});

document.getElementById('btnChangeStudentMidway').addEventListener('click', () => {
  const newName = prompt('Ganti nama siswa yang sedang berbicara:', state.currentStudentName);
  if (newName !== null && newName.trim() !== '') {
    setActiveStudent(newName);
  }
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

document.getElementById('btnClearTranscript').addEventListener('click', () => {
  transcriptText.innerHTML = '<span class="placeholder-text">Teks di-reset. Silakan siswa berbicara kembali.</span>';
});

btnNextQuestion.addEventListener('click', () => {
  const totalQuestions = state.currentSituation.questions.length;
  if (state.currentQuestionIndex + 1 < totalQuestions) {
    state.currentQuestionIndex++;
    loadQuestion();
  } else {
    openTeacherEvaluation();
  }
});

// Rating Card Selection
document.querySelectorAll('.rating-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.rating-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    state.selectedRating = card.dataset.badge;
  });
});

// Simpan & Lanjut Siswa Berikutnya (Langsung ke sesi speaking topik yang sama)
document.getElementById('btnSaveAndNextStudent').addEventListener('click', () => {
  saveCurrentStudentRecord();
  const nextName = inputNextStudent.value.trim() || `Student ${state.records.length + 1}`;
  setActiveStudent(nextName);
  startConversation();
});

// Simpan & Ganti Topik
document.getElementById('btnSaveAndChangeTopic').addEventListener('click', () => {
  saveCurrentStudentRecord();
  const nextName = inputNextStudent.value.trim();
  if (nextName) setActiveStudent(nextName);
  renderSituations();
  switchScreen('situations');
});

// Simpan & Lihat Rekap Kelas
document.getElementById('btnSaveAndViewRecord').addEventListener('click', () => {
  saveCurrentStudentRecord();
  const nextName = inputNextStudent.value.trim();
  if (nextName) setActiveStudent(nextName);
  modalRecords.style.display = 'flex';
});

// Modal Class Records Controls
document.getElementById('btnOpenRecords').addEventListener('click', () => {
  modalRecords.style.display = 'flex';
});

document.getElementById('btnCloseRecords').addEventListener('click', () => {
  modalRecords.style.display = 'none';
});

document.getElementById('btnClearRecords').addEventListener('click', () => {
  if (confirm('Yakin ingin menghapus semua catatan performa siswa hari ini?')) {
    state.records = [];
    updateRecordUI();
  }
});

document.getElementById('btnExportCSV').addEventListener('click', () => {
  if (state.records.length === 0) {
    alert('Belum ada data untuk diunduh.');
    return;
  }
  let csvContent = 'No,Nama Siswa,Topik Situasi,Evaluasi Guru,Catatan Guru,Waktu\n';
  state.records.forEach((r, idx) => {
    const cleanNote = `"${(r.note || '').replace(/"/g, '""')}"`;
    csvContent += `${idx + 1},"${r.studentName}","${r.situation}","${r.rating}",${cleanNote},"${r.timestamp}"\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `SpeakUp_Class_Record_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
});

// ==========================================
// 8. INITIALIZE APP
// ==========================================
renderCharacters();
updateRecordUI();
