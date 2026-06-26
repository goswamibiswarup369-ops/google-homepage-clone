// Canvas Google doodle animation
const canvas  = document.getElementById('doodleCanvas');
const ctx     = canvas.getContext('2d');

const letters = [
  { char: 'G', color: '#4285f4' },
  { char: 'o', color: '#ea4335' },
  { char: 'o', color: '#fbbc05' },
  { char: 'g', color: '#4285f4' },
  { char: 'l', color: '#34a853' },
  { char: 'e', color: '#ea4335' }
];

let bounceAngles = letters.map((_, i) => (i * Math.PI) / 3);

function drawDoodle() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 80px arial, sans-serif';
  ctx.textBaseline = 'middle';
  const letterW = canvas.width / letters.length;

  letters.forEach((l, i) => {
    const x      = i * letterW + letterW / 2 - 20;
    const bounce = Math.sin(bounceAngles[i]) * 6;
    const y      = canvas.height / 2 + bounce;

    ctx.shadowColor   = 'rgba(0,0,0,0.15)';
    ctx.shadowBlur    = 4;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = l.color;
    ctx.fillText(l.char, x, y);
    ctx.shadowColor = 'transparent';

    bounceAngles[i] += 0.04;
  });

  requestAnimationFrame(drawDoodle);
}
drawDoodle();

canvas.addEventListener('click', () => {
  window.open('https://www.google.com/doodles', '_blank');
});

// Language data
const langData = {
  en: { name:'English',   offering:'Google offered in:',          searchBtn:'Google Search',  luckyBtn:"I'm Feeling Lucky",               placeholder:'',           notify:'🌐 Language set to English',              country:'India',        speechLang:'en-IN'  },
  hi: { name:'हिन्दी',     offering:'Google इसमें उपलब्ध है:',     searchBtn:'Google खोज',     luckyBtn:'मैं भाग्यशाली महसूस कर रहा हूँ',  placeholder:'खोजें...',    notify:'🌐 भाषा हिन्दी में बदली गई',              country:'भारत',        speechLang:'hi-IN'  },
  bn: { name:'বাংলা',      offering:'Google এ পাওয়া যাচ্ছে:',      searchBtn:'Google অনুসন্ধান',luckyBtn:'আমি ভাগ্যবান অনুভব করছি',         placeholder:'খুঁজুন...',   notify:'🌐 ভাষা বাংলায় পরিবর্তিত হয়েছে',          country:'ভারত',        speechLang:'bn-IN'  },
  te: { name:'తెలుగు',     offering:'Google అందుబాటులో ఉంది:',     searchBtn:'Google శోధన',    luckyBtn:'నాకు అదృష్టంగా అనిపిస్తోంది',      placeholder:'వెతకండి...', notify:'🌐 భాష తెలుగులోకి మార్చబడింది',            country:'భారతదేశం',   speechLang:'te-IN'  },
  mr: { name:'मराठी',      offering:'Google यात उपलब्ध आहे:',      searchBtn:'Google शोध',     luckyBtn:'मला नशीबवान वाटत आहे',              placeholder:'शोधा...',    notify:'🌐 भाषा मराठीत बदलली',                    country:'भारत',        speechLang:'mr-IN'  },
  ta: { name:'தமிழ்',      offering:'Google இல் கிடைக்கிறது:',      searchBtn:'Google தேடல்',   luckyBtn:'நான் அதிர்ஷ்டசாலி போல் உணர்கிறேன்',placeholder:'தேடுங்கள்...',notify:'🌐 மொழி தமிழுக்கு மாற்றப்பட்டது',          country:'இந்தியா',      speechLang:'ta-IN'  },
  gu: { name:'ગુજરાતી',    offering:'Google ઉપલબ્ધ છે:',           searchBtn:'Google શોધ',     luckyBtn:'મને નસીબ લાગે છે',                  placeholder:'શોધો...',    notify:'🌐 ભાષા ગુજરાતીમાં બદલાઈ',                country:'ભારત',        speechLang:'gu-IN'  },
  kn: { name:'ಕನ್ನಡ',      offering:'Google ಲಭ್ಯವಿದೆ:',            searchBtn:'Google ಹುಡುಕಾಟ', luckyBtn:'ನಾನು ಅದೃಷ್ಟವಂತ ಎಂದು ಭಾವಿಸುತ್ತೇನೆ', placeholder:'ಹುಡುಕಿ...',  notify:'🌐 ಭಾಷೆ ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ',          country:'ಭಾರತ',        speechLang:'kn-IN'  },
  ml: { name:'മലയാളം',     offering:'Google ലഭ്യമാണ്:',           searchBtn:'Google തിരയൽ',  luckyBtn:'എനിക്ക് ഭാഗ്യം തോന്നുന്നു',        placeholder:'തിരയുക...',  notify:'🌐 ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി',             country:'ഭാരതം',       speechLang:'ml-IN'  },
  pa: { name:'ਪੰਜਾਬੀ',     offering:'Google ਉਪਲਬਧ ਹੈ:',           searchBtn:'Google ਖੋਜ',     luckyBtn:'ਮੈਨੂੰ ਖੁਸ਼ਕਿਸਮਤ ਮਹਿਸੂਸ ਹੋ ਰਿਹਾ ਹੈ',placeholder:'ਖੋਜੋ...',    notify:'🌐 ਭਾਸ਼ਾ ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲੀ',               country:'ਭਾਰਤ',        speechLang:'pa-IN'  }
};

let currentLang        = 'en';
let currentSpeechLang  = 'en-IN';

function applyLanguage(code) {
  const data = langData[code];
  if (!data) return;
  currentLang       = code;
  currentSpeechLang = data.speechLang;

  document.getElementById('googleSearchBtn').textContent = data.searchBtn;
  document.getElementById('luckyBtn').textContent        = data.luckyBtn;
  document.getElementById('searchInput').placeholder     = data.placeholder;
  document.getElementById('langText').textContent        = data.offering;
  document.getElementById('countryName').textContent     = data.country;

  document.querySelectorAll('.lang-link').forEach(a => {
    a.classList.toggle('active-lang', a.dataset.lang === code);
  });

  const notify = document.getElementById('langNotify');
  notify.textContent = data.notify;
  notify.classList.add('show');
  clearTimeout(notify._timer);
  notify._timer = setTimeout(() => notify.classList.remove('show'), 3000);
}

document.querySelectorAll('.lang-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    applyLanguage(link.dataset.lang);
  });
});

// Search suggestions
const searchInput     = document.getElementById('searchInput');
const searchBox       = document.getElementById('searchBox');
const suggestionsBox  = document.getElementById('suggestionsBox');
const googleSearchBtn = document.getElementById('googleSearchBtn');
const luckyBtn        = document.getElementById('luckyBtn');

const sampleSuggestions = [
  'google maps','google translate','google drive','google photos',
  'google meet','gmail','google chrome download','google classroom',
  'youtube','weather today','news today','cricket score',
  'stock market','movies near me','ipl 2025','train ticket booking'
];

const searchSVG = `<svg focusable="false" viewBox="0 0 24 24">
  <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5
    6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5
    4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5
    9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
</svg>`;

function showSuggestions(query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) { hideSuggestions(); return; }
  const filtered = sampleSuggestions.filter(s => s.includes(trimmed));
  if (!filtered.length) { hideSuggestions(); return; }
  suggestionsBox.innerHTML = filtered.slice(0, 8).map(s =>
    `<div class="suggestion-item" onclick="selectSuggestion('${s}')">
      ${searchSVG}<span>${s}</span>
    </div>`
  ).join('');
  suggestionsBox.classList.add('visible');
  searchBox.classList.add('focused');
}

function hideSuggestions() {
  suggestionsBox.classList.remove('visible');
  suggestionsBox.innerHTML = '';
  searchBox.classList.remove('focused');
}

function selectSuggestion(text) {
  searchInput.value = text;
  hideSuggestions();
  doSearch(text);
}

function doSearch(query) {
  const q = (query !== undefined ? query : searchInput.value).trim();
  if (q) {
    window.open('https://www.google.com/search?q=' + encodeURIComponent(q), '_blank');
  } else {
    searchInput.focus();
  }
}

searchInput.addEventListener('input',   () => showSuggestions(searchInput.value));
searchInput.addEventListener('focus',   () => { if (searchInput.value.trim()) showSuggestions(searchInput.value); });
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter')  { hideSuggestions(); doSearch(); }
  if (e.key === 'Escape') { hideSuggestions(); }
});
document.addEventListener('click', e => {
  if (!searchBox.contains(e.target) && !suggestionsBox.contains(e.target)) hideSuggestions();
});
googleSearchBtn.addEventListener('click', () => { hideSuggestions(); doSearch(); });
luckyBtn.addEventListener('click', () => {
  const q = searchInput.value.trim();
  if (q) window.open('https://www.google.com/search?q=' + encodeURIComponent(q) + '&btnI=1', '_blank');
  else searchInput.focus();
});

// Voice search (Web Speech API)
const micBtn       = document.getElementById('micBtn');
const micOverlay   = document.getElementById('micOverlay');
const micCloseBtn  = document.getElementById('micCloseBtn');
const micBigBtn    = document.getElementById('micBigBtn');
const micPulse     = document.getElementById('micPulse');
const micStatus    = document.getElementById('micStatus');
const micTranscript= document.getElementById('micTranscript');

let recognition = null;
let isListening = false;

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function setupRecognition() {
  if (!SpeechRecognition) return null;

  const rec = new SpeechRecognition();
  rec.continuous     = false;
  rec.interimResults = true;
  rec.lang           = currentSpeechLang;

  rec.onstart = () => {
    isListening = true;
    micBigBtn.classList.add('listening');
    micBtn.classList.add('listening');
    micPulse.classList.add('pulsing');
    micStatus.textContent     = 'Listening…';
    micTranscript.textContent = '';
  };

  rec.onresult = (e) => {
    let interim = '';
    let final   = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) final += t;
      else interim += t;
    }
    micTranscript.textContent = final || interim;
    if (final) {
      searchInput.value = final;
      stopListening();
      setTimeout(() => {
        closeMicOverlay();
        doSearch(final);
      }, 600);
    }
  };

  rec.onerror = (e) => {
    stopListening();
    if (e.error === 'not-allowed' || e.error === 'denied') {
      micStatus.textContent = '❌ Microphone access denied. Please allow mic in browser settings.';
    } else if (e.error === 'no-speech') {
      micStatus.textContent = '🔇 No speech detected. Try again.';
    } else {
      micStatus.textContent = '⚠️ Error: ' + e.error + '. Try again.';
    }
  };

  rec.onend = () => {
    stopListening();
    if (micStatus.textContent === 'Listening…') {
      micStatus.textContent = 'Tap the mic and speak';
    }
  };

  return rec;
}

function startListening() {
  if (!SpeechRecognition) {
    micStatus.textContent = '❌ Your browser does not support voice search. Try Chrome.';
    return;
  }
  recognition = setupRecognition();
  recognition.lang = currentSpeechLang;
  try {
    recognition.start();
  } catch(err) {
    micStatus.textContent = '⚠️ Could not start mic: ' + err.message;
  }
}

function stopListening() {
  isListening = false;
  micBigBtn.classList.remove('listening');
  micBtn.classList.remove('listening');
  micPulse.classList.remove('pulsing');
  if (recognition) {
    try { recognition.stop(); } catch(e) {}
  }
}

function openMicOverlay() {
  micOverlay.classList.add('active');
  micStatus.textContent     = 'Tap the mic and speak';
  micTranscript.textContent = '';
  startListening();
}

function closeMicOverlay() {
  stopListening();
  micOverlay.classList.remove('active');
}

micBtn.addEventListener('click', () => {
  openMicOverlay();
});

micBigBtn.addEventListener('click', () => {
  if (isListening) {
    stopListening();
    micStatus.textContent = 'Tap the mic and speak';
  } else {
    startListening();
  }
});

micCloseBtn.addEventListener('click', closeMicOverlay);

micOverlay.addEventListener('click', (e) => {
  if (e.target === micOverlay) closeMicOverlay();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && micOverlay.classList.contains('active')) closeMicOverlay();
});
