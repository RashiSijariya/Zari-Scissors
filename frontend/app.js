const STUDIO_PHONE = "+91 93404 08903";
const STUDIO_LOCATION = "Limbodhi, Indore";

const STOPWORDS = new Set([
  "what", "where", "when", "how", "much", "is", "are", "the", "a", "an", "for",
  "to", "in", "on", "of", "do", "you", "your", "can", "i", "get", "have", "any",
  "hair", "salon", "studio", "service", "services", "price", "cost", "charges",
  "please", "tell", "me", "about", "does", "with", "at", "appointment"
]);

let faqs = [
  {
    id: "FAQ-01",
    q: "Where are you located and what are your timings?",
    a: `Zari & Scissors is located in ${STUDIO_LOCATION}. We are open Tuesday to Sunday from 10:30 AM to 8:30 PM (closed Mondays, except prior bridal bookings).`,
    keywords: ["location", "address", "limbodhi", "indore", "timing", "timings", "hours", "open", "closed", "monday", "sunday"]
  },
  {
    id: "FAQ-02",
    q: "How can I reach the front desk directly?",
    a: `You can call or WhatsApp our front desk directly at ${STUDIO_PHONE}, or leave your details here for an instant callback from our senior coordinator.`,
    keywords: ["phone", "number", "call", "whatsapp", "contact", "reach", "desk"]
  },
  {
    id: "FAQ-03",
    q: "How much is a haircut and blow-dry?",
    a: "A precision haircut with wash and signature blow-dry is ₹799 with stylist Kabir and ₹1,199 with Creative Director Aarti (all prices inclusive of GST).",
    keywords: ["haircut", "cut", "trim", "blowdry", "blow", "dry", "layer", "bangs", "fringe", "aarti", "kabir"]
  },
  {
    id: "FAQ-04",
    q: "What are your hair colour and balayage prices?",
    a: "Ammonia-free global hair colour starts at ₹3,499, root touch-up is ₹1,899, and hand-painted Balayage or Highlights start at ₹5,999 depending on hair length.",
    keywords: ["colour", "color", "balayage", "highlights", "root", "touchup", "grey", "ammonia", "ombre"]
  },
  {
    id: "FAQ-05",
    q: "Do you offer Keratin or Hair Botox treatments?",
    a: "Yes! Formaldehyde-free Keratin and Hair Botox treatments start at ₹4,500 for shoulder-length hair and go up to ₹7,999 for waist-length hair, including aftercare serum guidance.",
    keywords: ["keratin", "botox", "smooth", "smoothing", "frizz", "straightening", "treatment"]
  },
  {
    id: "FAQ-06",
    q: "Do you offer bridal makeup packages and trials?",
    a: "Our HD Bridal Makeup package is ₹14,999 and Airbrush Bridal Makeup is ₹21,999 (inclusive of draping, lashes, and hairstyling by Meera). Paid bridal trials are available at ₹2,500, redeemable against your final booking.",
    keywords: ["bridal", "bride", "makeup", "hd", "airbrush", "wedding", "trial", "meera", "sangeet", "engagement"]
  },
  {
    id: "FAQ-07",
    q: "What facials and skin treatments do you have?",
    a: "We offer O3+ Brightening Clean-ups at ₹1,299, De-tan Rituals at ₹999, and 6-step HydraFacial MD sessions at ₹3,499.",
    keywords: ["facial", "hydrafacial", "skin", "cleanup", "detan", "glow", "o3"]
  },
  {
    id: "FAQ-08",
    q: "What are your waxing and threading rates?",
    a: "Eyebrow threading is ₹60, upper lip is ₹40, full-arms + underarms Rica waxing is ₹899, and full-legs Rica waxing is ₹1,099.",
    keywords: ["wax", "waxing", "rica", "threading", "eyebrow", "eyebrows", "upper", "lip"]
  },
  {
    id: "FAQ-09",
    q: "What payment methods do you accept?",
    a: "We accept all UPI apps (GPay, PhonePe, Paytm), debit/credit cards, and cash, with instant GST e-invoices.",
    keywords: ["payment", "pay", "upi", "gpay", "phonepe", "card", "cash", "gst", "invoice"]
  },
  {
    id: "FAQ-10",
    q: "What is your cancellation and rescheduling policy?",
    a: "Regular appointments can be rescheduled free of charge up to 4 hours prior. Bridal bookings require 7 days' notice for date changes.",
    keywords: ["cancel", "cancellation", "reschedule", "late", "policy", "refund"]
  }
];

const guardrails = [
  {
    id: "GR-01",
    name: "At-Home Chemical / Developer Formulas",
    triggers: ["developer", "volume", "bleach ratio", "mix at home", "peroxide", "formula"],
    reply: `For your hair safety, I cannot prescribe chemical developer ratios or at-home bleaching instructions. Please book a free 15-minute strand test with stylist Aarti or call our desk at ${STUDIO_PHONE}.`
  },
  {
    id: "GR-02",
    name: "Medical Scalp / Dermatological Advice",
    triggers: ["alopecia", "ringworm", "psoriasis", "bleeding scalp", "infection", "prescription", "medicine"],
    reply: `I can't provide medical advice for scalp or skin conditions. Please consult a dermatologist first—once cleared, our team at ${STUDIO_PHONE} will gladly recommend gentle salon care.`
  },
  {
    id: "GR-03",
    name: "Blind Color-Correction Quotes",
    triggers: ["box dye", "henna", "metallic", "exact quote without seeing"],
    reply: `Color correction over box dye or henna requires an in-person strand inspection before quoting a final price. Would you like me to schedule a complimentary consultation at Limbodhi, Indore?`
  }
];

const urgentKeywords = ["orange", "green hair", "burning", "tonight", "wedding tomorrow", "sangeet tonight", "emergency", "ruined"];

let leads = [
  { name: "Aarohi Deshmukh", phone: "+91 98261 11204", service: "Airbrush Bridal Makeup", slot: "12 Dec • 11:00 AM", status: "Booked" },
  { name: "Rohan Malhotra", phone: "+91 97550 88319", service: "Haircut & Styling (Kabir)", slot: "Tomorrow • 5:30 PM", status: "Contacted" },
  { name: "Sneha Patwardhan", phone: "+91 99812 44092", service: "Keratin Treatment", slot: "Saturday • 2:00 PM", status: "New" }
];

let unansweredLogs = [
  "Do you provide home-service bridal draping outside Indore city limits?",
  "Do you offer student discounts on weekdays?"
];

let totalChats = 18;
let resolvedChats = 15;

// DOM Elements
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const leadDrawer = document.getElementById("leadDrawer");

function addMessage(text, sender = "bot", meta = "", isUrgent = false) {
  const div = document.createElement("div");
  div.className = `msg ${sender === "user" ? "msg-user" : "msg-bot"} ${isUrgent ? "urgent" : ""}`;
  div.innerHTML = `${text}${meta ? `<span class="msg-meta">${meta}</span>` : ""}`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 1 && !STOPWORDS.has(w));
}

function routeMessage(rawText) {
  const clean = rawText.trim().toLowerCase();
  const tokens = tokenize(rawText);
  totalChats++;

  // 1. Greetings
  if (/^(hi|hello|hey|namaste|good morning|good evening)\b/.test(clean) && tokens.length <= 2) {
    resolvedChats++;
    updateTelemetry("GREETING", "INTENT-HELLO", 1.0, false, `Tokens: [${tokens.join(", ")}] -> Conversational greeting`);
    return { text: `Namaste! Welcome to Zari & Scissors in ${STUDIO_LOCATION}. Ask me about haircuts, hair colour, keratin, HydraFacial, bridal packages, or timings—or tap "Book Callback" anytime.` };
  }

  // 2. Gratitude
  if (/^(thanks|thank you|thx|shukriya)\b/.test(clean)) {
    resolvedChats++;
    updateTelemetry("CLOSING", "INTENT-THANKS", 1.0, false, "Polite acknowledgement matched");
    return { text: `You're very welcome! If you'd like us to reserve a slot or call you back from ${STUDIO_PHONE}, just let me know.` };
  }

  // 3. Urgent Escalation Check
  const urgentHit = urgentKeywords.find(k => clean.includes(k));
  if (urgentHit) {
    leadDrawer.classList.remove("hidden");
    updateTelemetry("ESCALATE_HUMAN", `URGENT-${urgentHit.toUpperCase()}`, 0.98, true, `Urgent trigger "${urgentHit}" detected -> Opening priority callback drawer`);
    return {
      urgent: true,
      text: `I've flagged this as a priority request for our Senior Stylist. Please share your name and number in the form below—or call our Limbodhi desk directly at <strong>${STUDIO_PHONE}</strong> so we can assist you immediately.`
    };
  }

  // 4. Policy Guardrails Check
  for (const gr of guardrails) {
    const hit = gr.triggers.find(t => clean.includes(t));
    if (hit) {
      resolvedChats++;
      updateTelemetry("GUARDRAIL_BLOCK", gr.id, 0.96, true, `Blocked by ${gr.id} (${gr.name}) on trigger "${hit}"`);
      return { urgent: true, text: gr.reply };
    }
  }

  // 5. Verified FAQ Scoring (Stopword-Filtered)
  let bestFaq = null;
  let bestScore = 0;

  for (const faq of faqs) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (tokens.includes(kw) || tokens.includes(kw.replace(/s$/, ""))) {
        score += 1.25;
      } else if (kw.length > 4 && clean.includes(kw)) {
        score += 0.9;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }

  if (bestFaq && bestScore >= 1.1) {
    resolvedChats++;
    updateTelemetry("FAQ_ANSWERED", bestFaq.id, Math.min(0.99, (bestScore / 3)).toFixed(2), false, `Tokens: [${tokens.join(", ")}] -> Matched ${bestFaq.id} (score ${bestScore.toFixed(2)})`);
    return { text: bestFaq.a, meta: `Verified Source: ${bestFaq.id}` };
  }

  // 6. Unanswered / Out-of-Scope Fallback
  unansweredLogs.unshift(rawText.trim());
  leadDrawer.classList.remove("hidden");
  renderDashboard();
  updateTelemetry("UNANSWERED_LOGGED", "GAP-CAPTURE", 0.25, true, `Tokens: [${tokens.join(", ")}] -> Below threshold (score ${bestScore.toFixed(2)}). Logged to Owner Gap Report.`);
  return {
    text: `I don't have an approved answer for that specific request in my salon handbook yet. I've logged your question for our studio manager—leave your contact details below or call <strong>${STUDIO_PHONE}</strong> and we'll confirm right away.`
  };
}

function updateTelemetry(action, matchId, score, escalate, trace) {
  const actEl = document.getElementById("teleAction");
  actEl.textContent = action;
  actEl.className = `tele-val ${escalate ? "tag-warn" : "tag-sage"}`;
  document.getElementById("teleMatchId").textContent = matchId;
  document.getElementById("teleScore").textContent = score;
  document.getElementById("teleEscalation").textContent = escalate ? "YES — Human Desk" : "No";
  document.getElementById("teleTrace").textContent = trace;
  updateKpis();
}

function updateKpis() {
  document.getElementById("kpiChats").textContent = totalChats;
  document.getElementById("kpiResolved").textContent = `${Math.round((resolvedChats / totalChats) * 100)}%`;
  document.getElementById("kpiLeads").textContent = leads.length;
  document.getElementById("kpiGaps").textContent = unansweredLogs.length;
  document.getElementById("leadBadge").textContent = leads.length;
}

// Event Listeners
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  userInput.value = "";

  setTimeout(() => {
    const res = routeMessage(text);
    addMessage(res.text, "bot", res.meta || "", res.urgent);
  }, 220);
});

document.querySelectorAll(".chip").forEach(btn => {
  btn.addEventListener("click", () => {
    userInput.value = btn.dataset.q;
    chatForm.dispatchEvent(new Event("submit"));
  });
});

document.getElementById("openLeadBtn").addEventListener("click", () => leadDrawer.classList.remove("hidden"));
document.getElementById("closeLeadDrawer").addEventListener("click", () => leadDrawer.classList.add("hidden"));

document.getElementById("leadForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("callerName").value.trim();
  const phone = document.getElementById("callerPhone").value.trim();
  const service = document.getElementById("callerService").value;
  const slot = document.getElementById("callerTime").value.trim() || "Flexible";

  leads.unshift({ name, phone, service, slot, status: "New" });
  leadDrawer.classList.add("hidden");
  document.getElementById("leadForm").reset();

  const summary = `NEW SALON LEAD — ZARI & SCISSORS (LIMBODHI)\n• Client: ${name}\n• Phone: ${phone}\n• Service: ${service}\n• Preferred Slot: ${slot}\n• Consent: Verified\n• Forwarded to Owner: ${STUDIO_PHONE}`;
  document.getElementById("waPayload").textContent = summary;
  document.getElementById("whatsappPreviewBox").classList.remove("hidden");

  addMessage(`Thank you, <strong>${name}</strong>! Your inquiry for <strong>${service}</strong> has been sent to our studio owner at <strong>${STUDIO_PHONE}</strong>. Expect a WhatsApp/call confirmation shortly.`, "bot", "Lead Captured & Dispatched");
  renderDashboard();
});

document.getElementById("copyWaBtn").addEventListener("click", () => {
  navigator.clipboard.writeText(document.getElementById("waPayload").textContent);
  document.getElementById("copyWaBtn").textContent = "Copied!";
  setTimeout(() => (document.getElementById("copyWaBtn").textContent = "Copy"), 1500);
});

// Tabs
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Mode toggle (Chat vs Simulated Call)
document.getElementById("modeVoiceBtn").addEventListener("click", () => {
  document.getElementById("modeVoiceBtn").classList.add("active");
  document.getElementById("modeChatBtn").classList.remove("active");
  document.getElementById("voiceBanner").classList.remove("hidden");
});

document.getElementById("modeChatBtn").addEventListener("click", () => {
  document.getElementById("modeChatBtn").classList.add("active");
  document.getElementById("modeVoiceBtn").classList.remove("active");
  document.getElementById("voiceBanner").classList.add("hidden");
});

// Render Dashboard & KB
function renderDashboard() {
  const tbody = document.getElementById("leadsTableBody");
  tbody.innerHTML = leads.map(l => `
    <tr>
      <td><strong>${l.name}</strong></td>
      <td class="mono">${l.phone}</td>
      <td>${l.service}<br><small>${l.slot}</small></td>
      <td><strong>${l.status}</strong></td>
    </tr>
  `).join("");

  const ul = document.getElementById("unansweredList");
  ul.innerHTML = unansweredLogs.map(q => `<li>"${q}"</li>`).join("");
  updateKpis();
}

function renderKb() {
  document.getElementById("faqCount").textContent = faqs.length;
  document.getElementById("faqListContainer").innerHTML = faqs.map(f => `
    <div class="kb-item">
      <strong>[${f.id}] ${f.q}</strong>
      <p>${f.a}</p>
    </div>
  `).join("");

  document.getElementById("guardrailListContainer").innerHTML = guardrails.map(g => `
    <div class="kb-item">
      <strong>[${g.id}] ${g.name}</strong>
      <p>${g.reply}</p>
    </div>
  `).join("");
}

document.getElementById("addFaqForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("newFaqQ").value.trim();
  const a = document.getElementById("newFaqA").value.trim();
  const keywords = document.getElementById("newFaqKw").value.split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
  faqs.unshift({ id: `FAQ-${String(faqs.length + 1).padStart(2, "0")}`, q, a, keywords });
  e.target.reset();
  renderKb();
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const rows = [["Name", "Phone", "Service", "Preferred Slot", "Status"], ...leads.map(l => [l.name, l.phone, l.service, l.slot, l.status])];
  const csv = rows.map(r => r.map(v => `"${v}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "zari-scissors-leads.csv";
  a.click();
});

// Init
addMessage(`Namaste! I'm <strong>Ananya</strong>, the virtual receptionist at <strong>Zari & Scissors</strong> (${STUDIO_LOCATION}). How can I help you today?`);
renderDashboard();
renderKb();
