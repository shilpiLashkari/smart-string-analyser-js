// Grab DOM elements safely
const textInput = document.getElementById('textInput');
const highlightedText = document.getElementById('highlightedText');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');
const palindrome = document.getElementById('palindrome');
const mostFreqChar = document.getElementById('mostFreqChar');

// Attach listeners only if element exists
if (textInput) {
    textInput.addEventListener('input', analyzeText);
    textInput.addEventListener('scroll', syncScroll);
}

// Sync overlay scroll with textarea
function syncScroll() {
    highlightedText.scrollTop = textInput.scrollTop;
    highlightedText.scrollLeft = textInput.scrollLeft;
}

function analyzeText() {
    const text = textInput.value;

    charCount.textContent = getCharCount(text);
    wordCount.textContent = getWordCount(text);
    palindrome.textContent = isPalindrome(text) ? 'Yes' : 'No';
    mostFreqChar.textContent = getTopThreeFrequentChars(text);
}

// --- Helper Functions ---
function getCharCount(text) {
    return text.length;
}

function getWordCount(text) {
    return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
}

function isPalindrome(str) {
    const cleaned = str.toLowerCase()
        .replaceAll(/\s+/g, '')
        .replaceAll(/[^a-z0-9]/g, '');
    return cleaned !== '' && cleaned === cleaned.split('').reverse().join('');
}

function getTopThreeFrequentChars(str) {
    const cleaned = str.replaceAll(/[^a-z0-9]/gi, '').toLowerCase();
    if (cleaned === '') return 'N/A';

    const freqMap = {};
    for (const char of cleaned) {
        freqMap[char] = (freqMap[char] || 0) + 1;
    }

    const sorted = Object.entries(freqMap).sort((a, b) => b[1] - a[1]);
    const topThree = sorted.slice(0, 3).map(([char]) => char);
    return topThree.map((char) => `${char} (${freqMap[char]})`).join(', ');
}