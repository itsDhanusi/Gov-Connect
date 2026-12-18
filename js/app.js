const API_BASE = "";
let chatLang = localStorage.getItem("govconnect_chat_lang") || currentLang || "en";
const chatHistory = [];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTagsForDisplay(str) {
  return String(str ?? "")
    .replace(/<\/?u\s*>/gi, "")
    .replace(/[#*_`]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function handleHomeSearch(e) {
  e.preventDefault();
  const input = document.getElementById("homeSearchInput");
  const q = input ? input.value.trim() : "";
  window.location.href = `schemes.html?q=${encodeURIComponent(q)}`;
}

function toggleChatPopup(forceState) {
  const popup = document.getElementById("chatPopup");
  if (!popup) return;

  if (typeof forceState === "boolean") {
    popup.classList.toggle("open", forceState);
  } else {
    popup.classList.toggle("open");
  }

  syncChatLangUI();
  if (popup.classList.contains("open")) {
    const input = document.getElementById("chatInput");
    if (input) input.focus();
  }
}

function syncChatLangUI() {
  const enBtn = document.getElementById("chatLangEn");
  const taBtn = document.getElementById("chatLangTa");
  const input = document.getElementById("chatInput");
  const welcome = document.getElementById("chatWelcome");

  if (enBtn) enBtn.classList.toggle("active-lang", chatLang === "en");
  if (taBtn) taBtn.classList.toggle("active-lang", chatLang === "ta");
  if (input) {
    input.placeholder =
      chatLang === "ta"
        ? "தமிழ் அல்லது ஆங்கிலத்தில் கேளுங்கள்..."
        : "Ask in English or Tamil...";
  }
  if (welcome) {
    welcome.textContent =
      chatLang === "ta"
        ? "தமிழ் அல்லது ஆங்கிலத்தில் திட்டங்களைப் பற்றி கேளுங்கள் (எ.கா. விவசாயம், கல்வி, ஓய்வூதியம்)."
        : "Ask about schemes in Tamil or English (e.g., farmers, scholarship, pension).";
  }
}

function formatBotPayload(entry, lang) {
  if (entry.greeting) {
    const msg =
      lang === "ta"
        ? "வணக்கம்! மாணவர்கள், விவசாயிகள், பெண்கள் அல்லது முதியோர் ஓய்வூதியத் திட்டங்களைப் பற்றி கேளுங்கள்."
        : "Hello! Ask about Central or State Government schemes such as PM-KISAN, Pudhumai Penn, scholarships, or pensions.";
    return `<p>${escapeHtml(msg)}</p>`;
  }

  if (entry.localScheme) {
    const s = entry.localScheme;
    const isTa = lang === "ta";
    const title = isTa ? s.name_ta : s.name;
    const desc = isTa ? s.desc_ta : s.desc;
    const benefits = isTa && s.benefits_ta ? s.benefits_ta : s.benefits;
    const docs = isTa && s.documents_ta ? s.documents_ta : s.documents;
    const elig = isTa && s.eligibility_ta ? s.eligibility_ta : s.eligibility;
    const levelText = isTa ? (s.level === "State" ? "மாநில அரசு" : "மத்திய அரசு") : s.level;
    const stateText = isTa ? (s.state === "All India" ? "இந்தியா முழுவதும்" : "தமிழ்நாடு") : s.state;

    const rows = [
      [isTa ? "பலன்" : "Benefit", benefits],
      [isTa ? "பிரிவு" : "Level", `${levelText} (${stateText})`],
      [isTa ? "ஆவணங்கள்" : "Documents", docs.join(", ")]
    ];
    return `
      <div class="chat-summary">
        <div class="chat-title">${escapeHtml(title)}</div>
        <p>${escapeHtml(desc)}</p>
        <table class="chat-table">
          <tbody>
            ${rows.map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("")}
          </tbody>
        </table>
        <ul class="chat-points">
          ${elig.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
        </ul>
        <a href="${escapeHtml(s.link)}" target="_blank" rel="noopener noreferrer">${isTa ? "அதிகாரப்பூர்வ தளம்" : "Official Portal"}</a>
      </div>
    `;
  }

  const items = Array.isArray(entry.items) ? entry.items : [];
  if (!items.length) {
    return `<p>${escapeHtml(stripTagsForDisplay(entry.text || ""))}</p>`;
  }

  const heading = lang === "ta" ? "பொருத்தமான திட்ட விவரங்கள் (வழிகாட்டுதல் மட்டும்)" : "Scheme Summary (Guidance Only)";
  const colScheme = lang === "ta" ? "திட்டம்" : "Scheme";
  const colLevel = lang === "ta" ? "பிரிவு" : "Level";
  const colLink = lang === "ta" ? "இணைப்பு" : "Source";
  const note =
    lang === "ta"
      ? "இறுதி தகுதியை சம்பந்தப்பட்ட அரசுத் துறை உறுதி செய்யும்."
      : "Final eligibility is verified by the relevant government department.";

  return `
    <div class="chat-summary">
      <div class="chat-title">${escapeHtml(heading)}</div>
      <table class="chat-table">
        <thead><tr><th>${escapeHtml(colScheme)}</th><th>${escapeHtml(colLevel)}</th><th>${escapeHtml(colLink)}</th></tr></thead>
        <tbody>
          ${items.map((it) => {
            const name = stripTagsForDisplay(it.name);
            const level = lang === "ta"
              ? (it.level === "State" ? "மாநிலம்" : "மத்தியம்")
              : stripTagsForDisplay(it.level);
            return `
              <tr>
                <td><strong>${escapeHtml(name)}</strong></td>
                <td>${escapeHtml(level)}</td>
                <td><a href="${escapeHtml(it.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(colLink)}</a></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
      <ul class="chat-points">
        ${items.map((it) => `<li><strong>${escapeHtml(stripTagsForDisplay(it.name))}:</strong> ${escapeHtml(stripTagsForDisplay(it.desc))}...</li>`).join("")}
      </ul>
      <small style="color:#475569;">${escapeHtml(note)}</small>
    </div>
  `;
}

function rerenderChatMessages() {
  const messages = document.getElementById("chatMessages");
  if (!messages) return;

  const welcomeText =
    chatLang === "ta"
      ? "தமிழ் அல்லது ஆங்கிலத்தில் திட்டங்களைப் பற்றி கேளுங்கள் (எ.கா. விவசாயம், கல்வி, ஓய்வூதியம்)."
      : "Ask about schemes in Tamil or English (e.g., farmers, scholarship, pension).";

  const welcomeHtml = `<div class="msg msg-bot" id="chatWelcome">${escapeHtml(welcomeText)}</div>`;
  const historyHtml = chatHistory
    .map((entry) =>
      entry.role === "user"
        ? `<div class="msg msg-user">${escapeHtml(entry.text)}</div>`
        : `<div class="msg msg-bot">${formatBotPayload(entry, chatLang)}</div>`
    )
    .join("");

  messages.innerHTML = welcomeHtml + historyHtml;
  messages.scrollTop = messages.scrollHeight;
}

function setChatLanguage(lang) {
  chatLang = lang === "ta" ? "ta" : "en";
  localStorage.setItem("govconnect_chat_lang", chatLang);
  syncChatLangUI();
  rerenderChatMessages();
}

function renderSchemes() {
  const container = document.getElementById("schemesGrid");
  if (!container) return;

  const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const cat = document.getElementById("categoryFilter")?.value || "all";
  const level = document.getElementById("levelFilter")?.value || "all";

  const filtered = SCHEMES.filter((s) => {
    const matchesQ =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.name_ta.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q) ||
      s.desc_ta.toLowerCase().includes(q) ||
      s.state.toLowerCase().includes(q);
    const matchesCat = cat === "all" || s.category === cat;
    const matchesLevel = level === "all" || s.level === level;
    return matchesQ && matchesCat && matchesLevel;
  });

  if (filtered.length === 0) {
    container.innerHTML =
      `<p style="grid-column:1/-1;text-align:center;color:#475569;">` +
      (currentLang === "ta" ? "பொருத்தமான திட்டங்கள் கிடைக்கவில்லை." : "No matching schemes found.") +
      `</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((s) => {
      const title = currentLang === "ta" ? s.name_ta : s.name;
      const desc = currentLang === "ta" ? s.desc_ta : s.desc;
      const levelLabel =
        currentLang === "ta"
          ? s.level === "Central" ? "மத்திய அரசு" : "மாநில அரசு"
          : `${s.level} Government`;

      return `
        <article class="card">
          <span class="badge">${escapeHtml(levelLabel)}</span>
          <h3>${escapeHtml(title)}</h3>
          <p style="color:#475569;margin-top:0.5rem;">${escapeHtml(desc)}</p>
          <a class="btn" href="details.html?id=${encodeURIComponent(s.id)}">
            ${currentLang === "ta" ? "விவரம் பார்க்க" : "View Details"}
          </a>
        </article>
      `;
    })
    .join("");
}

function renderSchemeDetails() {
  const box = document.getElementById("schemeDetailsContainer");
  if (!box) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "pm-kisan";
  const s = SCHEMES.find((item) => item.id === id) || SCHEMES[0];

  const isTa = currentLang === "ta";
  const title = isTa ? s.name_ta : s.name;
  const desc = isTa ? s.desc_ta : s.desc;
  const levelText = isTa ? (s.level === "Central" ? "மத்திய அரசு" : "மாநில அரசு") : s.level;
  const stateText = isTa ? (s.state === "All India" ? "இந்தியா முழுவதும்" : "தமிழ்நாடு") : s.state;

  const eligibilityList = isTa && s.eligibility_ta ? s.eligibility_ta : (s.eligibility || []);
  const benefitsText = isTa && s.benefits_ta ? s.benefits_ta : s.benefits;
  const documentsList = isTa && s.documents_ta ? s.documents_ta : (s.documents || []);
  const processList = isTa && s.process_ta ? s.process_ta : (s.process || []);

  box.innerHTML = `
    <div class="card" style="margin-bottom:1.5rem;">
      <span class="badge">${escapeHtml(levelText)} | ${escapeHtml(stateText)}</span>
      <h1 style="margin-bottom:0.5rem;color:#0f294a;">${escapeHtml(title)}</h1>
      <p>${escapeHtml(desc)}</p>
      <a class="btn" href="${escapeHtml(s.link)}" target="_blank" rel="noopener noreferrer">
        ${isTa ? "அதிகாரப்பூர்வ இணையதளம்" : "Visit Official Portal"}
      </a>
      <p style="font-size:0.85rem;color:#475569;margin-top:0.65rem;">
        ${isTa ? "சரிபார்க்கப்பட்ட தேதி:" : "Source checked:"} ${escapeHtml(s.checked)}
      </p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="color:#0f294a;">${isTa ? "தகுதி வரம்புகள்" : "Eligibility Criteria"}</h3>
        <ul style="margin:0.8rem 0 0 1.2rem;">
          ${eligibilityList.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
        </ul>
        <h3 style="margin-top:1.2rem;color:#0f294a;">${isTa ? "பலன்கள்" : "Benefits"}</h3>
        <p>${escapeHtml(benefitsText)}</p>
      </div>

      <div class="card">
        <h3 style="color:#0f294a;">${isTa ? "தேவையான ஆவணங்கள்" : "Required Documents"}</h3>
        <ul style="margin:0.8rem 0 0 1.2rem;">
          ${documentsList.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
        <h3 style="margin-top:1.2rem;color:#0f294a;">${isTa ? "விண்ணப்பிக்கும் முறை" : "Application Process"}</h3>
        <ol style="margin:0.8rem 0 0 1.2rem;">
          ${processList.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ol>
      </div>
    </div>
  `;
}

function checkEligibility(e) {
  e.preventDefault();
  const age = Number(document.getElementById("elAge")?.value || 0);
  const gender = document.getElementById("elGender")?.value || "any";
  const state = document.getElementById("elState")?.value || "All India";
  const education = document.getElementById("elEducation")?.value || "any";
  const income = document.getElementById("elIncome")?.value || "any";
  const occ = document.getElementById("elOcc")?.value || "general";
  const land = document.getElementById("elLand")?.value || "no";
  const results = document.getElementById("eligibilityResults");
  if (!results) return;

  const isTa = currentLang === "ta";

  const scored = SCHEMES.map((s) => {
    let score = 0;
    const reasons = [];

    if (occ === "farmer" && s.category === "farmers") {
      score += 3;
      reasons.push(isTa ? "விவசாயத் தொழில் பொருத்தம்" : "Matches Farmer occupation");
    }
    if (land === "yes" && s.id === "pm-kisan") {
      score += 2;
      reasons.push(isTa ? "நில உரிமை பதிவு உள்ளது" : "Landholding record noted");
    }
    if (occ === "student" && s.category === "students") {
      score += 3;
      reasons.push(isTa ? "மாணவர் பிரிவு பொருத்தம்" : "Matches Student profile");
    }
    if (gender === "female" && state === "Tamil Nadu" && s.id === "pudhumai-penn") {
      score += 4;
      reasons.push(isTa ? "தமிழ்நாடு மாணவிகள் உயர்கல்வி" : "TN female higher-education match");
    }
    if ((occ === "senior" || age >= 60) && s.category === "senior") {
      score += 4;
      reasons.push(isTa ? "60+ வயது ஓய்வூதியப் பொருத்தம்" : "Age 60+ pension match");
    }
    if ((occ === "self-employed" || occ === "unemployed") && s.category === "employment") {
      score += 2;
      reasons.push(isTa ? "சுயதொழில் / கடன் உதவி" : "Livelihood / loan support");
    }
    if (income === "low" && s.category === "general") {
      score += 2;
      reasons.push(isTa ? "குறைந்த வருமான குடும்ப உதவி" : "Low-income family support");
    }
    if (education === "ug" && s.id === "post-matric") {
      score += 1;
      reasons.push(isTa ? "உயர்கல்வித் தகுதி" : "Higher education track");
    }

    return { scheme: s, score, reasons };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const list = scored.length
    ? scored
    : SCHEMES.slice(0, 2).map((s) => ({
        scheme: s,
        score: 1,
        reasons: [isTa ? "பொது வழிகாட்டுதல்" : "General guidance"]
      }));

  results.dataset.hasResults = "true";
  results.innerHTML = list
    .map(({ scheme: s, reasons }) => {
      const title = isTa ? s.name_ta : s.name;
      const desc = isTa ? s.desc_ta : s.desc;
      const whyLabel = isTa ? "காரணம்:" : "Why:";
      const badgeLabel = isTa ? "பொருந்தக்கூடிய வாய்ப்பு" : "Potential Match";
      const btnLabel = isTa ? "விவரம் பார்க்க" : "View Details";
      return `
        <div class="card" style="margin-bottom:1rem;">
          <span class="badge">${escapeHtml(badgeLabel)}</span>
          <h4>${escapeHtml(title)}</h4>
          <p style="font-size:0.9rem;color:#475569;">${escapeHtml(desc)}</p>
          <p style="font-size:0.82rem;color:#0f294a;margin-top:0.45rem;"><strong>${escapeHtml(whyLabel)}</strong> ${escapeHtml(reasons.join(" • "))}</p>
          <a class="btn" href="details.html?id=${encodeURIComponent(s.id)}">${escapeHtml(btnLabel)}</a>
        </div>
      `;
    })
    .join("");
}

function findLocalScheme(query) {
  const q = query.toLowerCase();
  return SCHEMES.find(
    (s) =>
      q.includes(s.category) ||
      q.includes(s.name.toLowerCase()) ||
      q.includes(s.name_ta.toLowerCase()) ||
      (q.includes("scholarship") && s.category === "students") ||
      (q.includes("கல்வி") && s.category === "students") ||
      (q.includes("விவசாய") && s.category === "farmers") ||
      (q.includes("பெண்") && s.category === "women") ||
      (q.includes("pension") && s.category === "senior") ||
      (q.includes("முதியோர்") && s.category === "senior") ||
      (q.includes("loan") && s.category === "employment")
  );
}

async function sendChatMessage(textOverride) {
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  if (!input || !messages) return;

  const query = (textOverride || input.value).trim();
  if (!query) return;

  toggleChatPopup(true);

  chatHistory.push({ role: "user", text: query });
  if (!textOverride) input.value = "";
  rerenderChatMessages();

  const loadingId = `loading-${Date.now()}`;
  messages.innerHTML += `<div class="msg msg-bot" id="${loadingId}">${chatLang === "ta" ? "தேடுகிறது..." : "Searching..."}</div>`;
  messages.scrollTop = messages.scrollHeight;

  let botEntry;
  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, lang: chatLang })
    });
    if (!res.ok) throw new Error("Backend unavailable");
    const data = await res.json();
    botEntry = {
      role: "bot",
      greeting: Boolean(data.greeting),
      items: Array.isArray(data.items) ? data.items : [],
      text: data.reply || ""
    };
  } catch (_) {
    const found = findLocalScheme(query);
    botEntry = found
      ? { role: "bot", localScheme: found }
      : {
          role: "bot",
          text:
            chatLang === "ta"
              ? "மாணவர்கள், விவசாயிகள், பெண்கள், முதியோர் ஓய்வூதியம் அல்லது முத்ரா கடன் பற்றி கேளுங்கள்."
              : "Try asking about students, farmers, women, senior pension, or Mudra loan."
        };
  }

  chatHistory.push(botEntry);
  rerenderChatMessages();
}

document.addEventListener("DOMContentLoaded", () => {
  syncChatLangUI();

  const params = new URLSearchParams(window.location.search);
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");

  if (searchInput && params.get("q")) searchInput.value = params.get("q");
  if (categoryFilter && params.get("category")) categoryFilter.value = params.get("category");

  renderSchemes();
  renderSchemeDetails();
});