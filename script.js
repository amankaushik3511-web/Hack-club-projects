const form = document.getElementById("introForm");
const generateBtn = form.querySelector(".generate-btn");
const emptyState = document.getElementById("emptyState");
const resultArea = document.getElementById("resultArea");
const introText = document.getElementById("introText");
const languageLabel = document.getElementById("languageLabel");
const statusText = document.getElementById("status");
const copyBtn = document.getElementById("copyBtn");

const languageNames = {
  en: "English", es: "Spanish", hi: "Hindi", fr: "French", de: "German",
  it: "Italian", pt: "Portuguese", bn: "Bengali", ur: "Urdu", ar: "Arabic",
  zh: "Chinese", ja: "Japanese", ko: "Korean", ru: "Russian", tr: "Turkish",
  nl: "Dutch", uk: "Ukrainian", id: "Indonesian", sw: "Swahili"
};

function buildIntroduction(data) {
  const parts = [`Hi! My name is ${data.name}.`];
  if (data.place) parts.push(`I am from ${data.place}.`);
  if (data.role) parts.push(`I am a ${data.role}.`);
  if (data.interests) parts.push(`I enjoy ${data.interests}.`);
  if (data.fact) parts.push(`Here is a fun fact about me: ${data.fact}`);
  parts.push("It is lovely to meet you!");
  return parts.join(" ");
}

async function translateText(text, targetLanguage) {
  // MyMemory provides a free translation endpoint for this demo.
  const params = new URLSearchParams({
    q: text,
    langpair: `en|${targetLanguage}`
  });
  const response = await fetch(`https://api.mymemory.translated.net/get?${params}`);
  if (!response.ok) throw new Error("The translation service is unavailable right now.");

  const result = await response.json();
  if (!result.responseData || !result.responseData.translatedText) {
    throw new Error("We couldn't get a translation. Please try again.");
  }
  if (result.responseStatus && Number(result.responseStatus) >= 400) {
    throw new Error("The translation service couldn't complete this request.");
  }
  return result.responseData.translatedText;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusText.textContent = "";

  const data = {
    name: form.name.value.trim(),
    place: form.place.value.trim(),
    role: form.role.value.trim(),
    interests: form.interests.value.trim(),
    fact: form.fact.value.trim()
  };
  const targetLanguage = form.language.value;

  if (!data.name) {
    form.name.focus();
    statusText.textContent = "Please enter your name first.";
    return;
  }

  const original = buildIntroduction(data);
  generateBtn.disabled = true;
  generateBtn.innerHTML = "Creating your introduction…";
  statusText.textContent = "Translating your introduction. One moment…";

  try {
    const translated = targetLanguage === "en"
      ? original
      : await translateText(original, targetLanguage);

    introText.textContent = translated;
    languageLabel.textContent = languageNames[targetLanguage] || "Selected language";
    emptyState.hidden = true;
    resultArea.hidden = false;
    statusText.textContent = "Your introduction is ready!";
  } catch (error) {
    statusText.textContent = `${error.message} Check your connection and try again.`;
  } finally {
    generateBtn.disabled = false;
    generateBtn.innerHTML = 'Create my introduction <span aria-hidden="true">↗</span>';
  }
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(introText.textContent);
    copyBtn.innerHTML = "Copied! <span>✓</span>";
    statusText.textContent = "Copied to your clipboard.";
    setTimeout(() => {
      copyBtn.innerHTML = 'Copy introduction <span>⧉</span>';
    }, 1800);
  } catch {
    statusText.textContent = "Clipboard access isn't available in this browser. Select and copy the text instead.";
  }
});
