// CONFIG
const CONFIG = {
    HISTORY_LIMIT: 5,
    TOP_CHAR_LIMIT: 3,
    DEBOUNCE_DELAY: 200
};

// DOM ELEMENTS
const textInput = document.getElementById('textInput');
const highlightedText = document.getElementById('highlightedText');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');
const palindrome = document.getElementById('palindrome');
const mostFreqChar = document.getElementById('mostFreqChar');

// STATE
const analysisHistory = [];
let debounceTimer = null;

// EVENTS
textInput.addEventListener('input', debounce(handleInput, CONFIG.DEBOUNCE_DELAY));
textInput.addEventListener('scroll', syncScroll);

// MAIN HANDLER
function handleInput() {
    const text = textInput.value;

    const analysis = analyzeText(text);
    updateUI(analysis);
    highlightText(text, analysis.topCharSet);
    storeHistory(analysis);
}

// SCROLL SYNC
function syncScroll() {
    highlightedText.scrollTop = textInput.scrollTop;
    highlightedText.scrollLeft = textInput.scrollLeft;
}

// ANALYSIS PIPELINE
function analyzeText(text) {
    const normalized = normalize(text);

    const charTotal = text.length;
    const wordTotal = countWords(text);
    const palindromeResult = isPalindrome(normalized);
    const frequencyMap = buildFrequencyMap(normalized);
    const topChars = extractTopCharacters(frequencyMap, CONFIG.TOP_CHAR_LIMIT);
    const readability = calculateReadability(wordTotal, charTotal);

    return {
        raw: text,
        chars: charTotal,
        words: wordTotal,
        palindrome: palindromeResult,
        topCharsText: formatTopChars(topChars, frequencyMap),
        topCharSet: new Set(topChars),
        readability
    };
}

// UI UPDATE
function updateUI(result) {
    charCount.textContent = result.chars;
    wordCount.textContent = result.words;
    palindrome.textContent = result.palindrome ? 'Yes' : 'No';
    mostFreqChar.textContent = result.topCharsText;
}


// TEXT HIGHLIGHTING 
function highlightText(text, highlightSet) {
    highlightedText.innerHTML = [...text]
        .map(char =>
            highlightSet.has(char.toLowerCase())
                ? `<span class="highlight">${escapeHTML(char)}</span>`
                : escapeHTML(char)
        )
        .join('');
}

// HISTORY (MEANINGFUL STATE)
function storeHistory(analysis) {
    analysisHistory.unshift({
        timestamp: Date.now(),
        chars: analysis.chars,
        words: analysis.words,
        palindrome: analysis.palindrome
    });

    if (analysisHistory.length > CONFIG.HISTORY_LIMIT) {
        analysisHistory.pop();
    }
}

// CORE UTILITIES
function countWords(text) {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function normalize(text) {
    return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function isPalindrome(cleaned) {
    if (!cleaned) return false;
    return cleaned === reverse(cleaned);
}

function reverse(str) {
    return [...str].reverse().join('');
}

// FREQUENCY LOGIC
function buildFrequencyMap(text) {
    const map = {};
    for (const char of text) {
        map[char] = (map[char] || 0) + 1;
    }
    return map;
}

function extractTopCharacters(freqMap, limit) {
    return Object.entries(freqMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([char]) => char);
}

function formatTopChars(chars, map) {
    if (!chars.length) return 'N/A';
    return chars.map(c => `${c} (${map[c]})`).join(', ');
}

// READABILITY (REAL FEATURE)
function calculateReadability(words, chars) {
    if (!words) return 'N/A';
    const avgWordLength = chars / words;

    if (avgWordLength < 4) return 'Easy';
    if (avgWordLength < 6) return 'Medium';
    return 'Hard';
}

// PERFORMANCE UTIL
function debounce(fn, delay) {
    return function (...args) {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// SAFETY
function escapeHTML(str) {
    return str
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}
