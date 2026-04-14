const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const audioEl = document.getElementById("audio");
const definitionsEl = document.getElementById("definitions");
const synonymsEl = document.getElementById("synonyms");

async function fetchWord(word) {
try {
const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
if (!res.ok) throw new Error("Word not found");

const data = await res.json();
displayWord(data[0]);

} catch (err) {
showError(err.message);
}
}

function displayWord(data) {
wordEl.textContent = data.word;
phoneticEl.textContent = data.phonetic || "";

const audio = data.phonetics.find(p => p.audio);
if (audio && audio.audio) {
audioEl.src = audio.audio;
audioEl.hidden = false;
} else {
audioEl.hidden = true;
}

definitionsEl.innerHTML = "<h3>Definitions:</h3>";
data.meanings.forEach(m => {
m.definitions.forEach(d => {
definitionsEl.innerHTML += `<p>• ${d.definition}</p>`;
});
});

let synSet = new Set();
data.meanings.forEach(m => {
m.definitions.forEach(d => {
if (d.synonyms) {
d.synonyms.forEach(s => synSet.add(s));
}
});
});

synonymsEl.innerHTML =
synSet.size > 0 ? "<h3>Synonyms:</h3>" + [...synSet].join(", ") : "No synonyms found.";
}

function showError(msg) {
wordEl.textContent = "Error";
phoneticEl.textContent = msg;
definitionsEl.innerHTML = "";
synonymsEl.innerHTML = "";
audioEl.hidden = true;
}

form.addEventListener("submit", (e) => {
e.preventDefault();

const word = input.value.trim();
if (!word) {
showError("Please enter a word.");
return;
}

fetchWord(word);
});