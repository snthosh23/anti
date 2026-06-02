// Speech Recognition Voice Parser
const VoiceExpense = {
  recognition: null,
  isRecording: false,

  init(onResultCallback, onErrorCallback) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech Recognition API is not supported in this browser.");
      return false;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';

    this.recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      console.log('Voice Heard:', text);
      const parsed = this.parseTranscript(text);
      onResultCallback(text, parsed);
    };

    this.recognition.onerror = (event) => {
      console.error('Speech Recognition Error:', event.error);
      onErrorCallback(event.error);
    };

    return true;
  },

  start(onStartCallback) {
    if (!this.recognition) return;
    this.recognition.start();
    this.isRecording = true;
    onStartCallback();
  },

  stop(onStopCallback) {
    if (!this.recognition) return;
    this.recognition.stop();
    this.isRecording = false;
    onStopCallback();
  },

  parseTranscript(text) {
    const lowerText = text.toLowerCase();
    
    // 1. Extract Amount
    const amountRegex = /(?:spent|income|amount|of|for)?\s*(?:[\$€£]?)\s*(\d+(?:\.\d{1,2})?)\s*(?:dollars|bucks|euros|pounds|rs|rupees)?/i;
    const matchAmount = lowerText.match(amountRegex) || lowerText.match(/(\d+(?:\.\d{1,2})?)/);
    let amount = matchAmount ? parseFloat(matchAmount[1]) : 0;

    if (!amount) {
      const numberWords = {
        'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 
        'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
        'twenty': 20, 'fifty': 50, 'hundred': 100
      };
      for (const [word, val] of Object.entries(numberWords)) {
        if (lowerText.includes(word)) {
          amount = val;
          break;
        }
      }
    }

    // 2. Extract Category
    let category = 'Others';
    const categoriesMap = {
      'Food': ['lunch', 'dinner', 'breakfast', 'food', 'groceries', 'restaurant', 'burger', 'pizza', 'starbucks', 'coffee', 'eat', 'eating'],
      'Housing': ['rent', 'apartment', 'housing', 'mortgage'],
      'Entertainment': ['netflix', 'movie', 'cinema', 'spotify', 'game', 'gaming', 'concert', 'party'],
      'Utilities': ['electricity', 'water', 'internet', 'wifi', 'phone', 'utility', 'gas'],
      'Transportation': ['uber', 'taxi', 'bus', 'train', 'flight', 'metro', 'car', 'fuel', 'petrol'],
      'Salary': ['salary', 'paycheck', 'wage'],
      'Freelance': ['freelance', 'client', 'gig']
    };

    for (const [catName, keywords] of Object.entries(categoriesMap)) {
      if (keywords.some(kw => lowerText.includes(kw))) {
        category = catName;
        break;
      }
    }

    // 3. Extract Title
    let title = 'Voice Entry';
    const onMatch = lowerText.split(/\s+on\s+/);
    if (onMatch.length > 1) {
      title = onMatch[1].replace(/[\.\?\!]/g, '').trim();
    } else {
      const words = lowerText.split(' ');
      const excluding = ['spent', 'dollars', 'bucks', 'and', 'for', 'the', 'a', 'on', 'of', 'amount'];
      const filtered = words.filter(w => !excluding.includes(w) && isNaN(w));
      if (filtered.length > 0) {
        title = filtered.join(' ');
      }
    }

    // Capitalize Title
    title = title.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    return {
      amount,
      category,
      title
    };
  }
};
