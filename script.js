let tenders = [
  {
    id: 1,
    title: "Мектепке компьютер жабдықтарын жеткізу",
    direction: "IT",
    customer: "Алматы қаласы білім бөлімі",
    budget: "25 000 000 ₸",
    deadline: "2026-05-20T18:00:00",
    status: "",
    automation: "AI құжаттарды тексеріп, тәуекел төмен екенін анықтады",
    risk: "low",
    riskText: "Low Risk",
    match: 92,
    summary: "Бұл тендер мектептерге компьютер, монитор және желілік жабдықтар жеткізуге арналған.",
    recommendation: "AI ұсынысы: қатысуға болады. Талаптар түсінікті, тәуекел төмен.",
    insights: ["Дедлайн жеткілікті", "Құжаттар стандартты", "Бюджет орташа", "Компанияға сәйкестік жоғары"],
    documents: ["Компания лицензиясы", "Салық анықтамасы", "Техникалық спецификация", "Жеткізу тәжірибесі"]
  },
  {
    id: 2,
    title: "Жол жөндеу жұмыстары",
    direction: "Construction",
    customer: "Астана қаласы әкімдігі",
    budget: "500 000 000 ₸",
    deadline: "2026-05-25T18:00:00",
    status: "",
    automation: "AI жоғары бәсекелестік пен көп құжат талаптарын анықтады",
    risk: "high",
    riskText: "High Risk",
    match: 58,
    summary: "Бұл тендер жол жөндеу, асфальт төсеу және құрылыс техникасын пайдалануды талап етеді.",
    recommendation: "AI ұсынысы: абай болу керек. Бюджет үлкен, талап көп, бәсекелестік жоғары.",
    insights: ["Бәсекелестік жоғары", "Лицензия міндетті", "Техника тізімі керек", "Тәуекел жоғары"],
    documents: ["Құрылыс лицензиясы", "Техника тізімі", "Қызметкерлер құжаты", "Бұрынғы жобалар"]
  },
  {
    id: 3,
    title: "Оқу кабинеттеріне интерактивті тақта сатып алу",
    direction: "Education",
    customer: "Шымкент білім басқармасы",
    budget: "40 000 000 ₸",
    deadline: "2026-05-30T18:00:00",
    status: "",
    automation: "AI техникалық талаптарды орташа күрделі деп бағалады",
    risk: "medium",
    riskText: "Medium Risk",
    match: 76,
    summary: "Білім мекемелеріне интерактивті тақталар мен оқу құралдарын жеткізу қажет.",
    recommendation: "AI ұсынысы: қатысуға болады, бірақ техникалық талаптарды мұқият тексеру керек.",
    insights: ["Техникалық талап бар", "Кепілдік құжаты керек", "Жеткізу мерзімі маңызды", "Сәйкестік жақсы"],
    documents: ["Өнім сертификаты", "Кепілдік құжаты", "Баға ұсынысы", "Жеткізу кестесі"]
  },
  {
    id: 4,
    title: "Медициналық құрал-жабдықтарды жеткізу",
    direction: "Medical",
    customer: "Қарағанды облыстық ауруханасы",
    budget: "90 000 000 ₸",
    deadline: "2026-05-22T18:00:00",
    status: "",
    automation: "AI дедлайн жақын екенін және сертификаттардың міндетті екенін анықтады",
    risk: "high",
    riskText: "High Risk",
    match: 61,
    summary: "Ауруханаға медициналық аппараттар мен арнайы жабдықтар жеткізу қажет.",
    recommendation: "AI ұсынысы: тек медициналық сертификаттарыңыз толық болса ғана қатысыңыз.",
    insights: ["Медициналық сертификат міндетті", "Құжат тәуекелі жоғары", "Тексеру қажет", "Дедлайн жақын"],
    documents: ["Медициналық лицензия", "Сертификаттар", "Кепілдік хат", "Жеткізу тәжірибесі"]
  }
];

const tenderList = document.getElementById("tenderList");
const tenderDetails = document.getElementById("tenderDetails");
const aiLoading = document.getElementById("aiLoading");
let chart;

function getCountdown(deadline) {
  const now = new Date();
  const end = new Date(deadline);
  const diff = end - now;

  if (diff <= 0) return "Deadline өтті";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  return `${days} күн ${hours} сағ ${minutes} мин қалды`;
}

function renderStats() {
  document.getElementById("totalCount").innerText = tenders.length;
  document.getElementById("analyzedCount").innerText = tenders.length;
  document.getElementById("highRiskCount").innerText =
    tenders.filter(t => t.risk === "high").length;
}

function renderChart() {
  const low = tenders.filter(t => t.risk === "low").length;
  const medium = tenders.filter(t => t.risk === "medium").length;
  const high = tenders.filter(t => t.risk === "high").length;

  const ctx = document.getElementById("riskChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Low Risk", "Medium Risk", "High Risk"],
      datasets: [{
        data: [low, medium, high],
        backgroundColor: ["#22c55e", "#f59e0b", "#ef4444"]
      }]
    }
  });
}

function renderTenders(data) {
  tenderList.innerHTML = "";

  data.forEach((tender) => {
    const card = document.createElement("div");
    card.className = "tender-card";
    card.onclick = () => showDetails(tender.id);

    card.innerHTML = `
      <div class="tender-header">
        <div>
          <h2>⭐ ${tender.title}</h2>
          <p>${tender.customer}</p>
        </div>
        <span class="badge ${tender.risk}">${tender.riskText}</span>
      </div>

      <div class="tender-meta">
        <span>Направление: ${tender.direction}</span>
        <span>Бюджет: ${tender.budget}</span>
        <span>Countdown: ${getCountdown(tender.deadline)}</span>
        <span>AI Match: ${tender.match}%</span>
      </div>

      <div class="progress">
        <div class="progress-fill" style="width: ${tender.match}%"></div>
      </div>
    `;

    tenderList.appendChild(card);
  });

  renderStats();
  renderChart();
}

function showDetails(id) {
  const tender = tenders.find((item) => item.id === id);

  tenderDetails.classList.add("hidden");
  aiLoading.classList.remove("hidden");

  setTimeout(() => {
    aiLoading.classList.add("hidden");
    tenderDetails.classList.remove("hidden");

    tenderDetails.innerHTML = `
      <h2>${tender.title}</h2>
      <p>${tender.customer}</p>

      <div class="detail-grid">
        <div class="detail-box">
          <span>Направление</span>
          <p>${tender.direction}</p>
        </div>

        <div class="detail-box">
          <span>Бюджет</span>
          <p>${tender.budget}</p>
        </div>

        <div class="detail-box">
          <span>Live Countdown</span>
          <p>${getCountdown(tender.deadline)}</p>
        </div>

        <div class="detail-box">
          <span>AI Match Score</span>
          <p>${tender.match}%</p>
          <div class="progress">
            <div class="progress-fill" style="width: ${tender.match}%"></div>
          </div>
        </div>

        <div class="detail-box">
          <span>Risk</span>
          <p>${tender.riskText}</p>
        </div>

        <div class="detail-box">
          <span>Automation</span>
          <p>${tender.automation}</p>
        </div>
      </div>

      <div class="ai-block">
        <h3>AI Summary</h3>
        <p>${tender.summary}</p>
      </div>

      <div class="ai-block">
        <h3>AI Recommendation</h3>
        <p>${tender.recommendation}</p>
      </div>

      <div class="ai-block">
        <h3>AI Insights</h3>
        <ul>
          ${tender.insights.map((item) => `<li>🤖 ${item}</li>`).join("")}
        </ul>
      </div>

      <div class="docs">
        <h3>Қажетті құжаттар</h3>
        <ul>
          ${tender.documents.map((doc) => `<li>✔ ${doc}</li>`).join("")}
        </ul>
      </div>

      <div class="proposal-box">
        <h3>Proposal Generator</h3>
        <p id="proposal-${tender.id}">AI өтінім мәтінін генерациялау үшін батырманы басыңыз.</p>
        <br>
        <button onclick="generateProposal(${tender.id})">Generate Proposal</button>
        <button onclick="downloadProposal(${tender.id})">Download Proposal</button>
        <button onclick="saveTender()">Save Tender</button>
        <button onclick="applyTender()">Apply</button>
      </div>

      <div class="chat-box">
        <h3>AI Assistant</h3>
        <p>Осы тендер туралы сұрақ қойыңыз:</p>
        <input id="chatInput-${tender.id}" placeholder="Мысалы: қандай құжат керек?" />
        <button onclick="askAI(${tender.id})">Ask AI</button>
        <div id="chatAnswer-${tender.id}" class="chat-answer hidden"></div>
      </div>
    `;

    tenderDetails.scrollIntoView({ behavior: "smooth" });
  }, 1000);
}

function filterTenders(direction) {
  tenderDetails.classList.add("hidden");

  if (direction === "all") {
    renderTenders(tenders);
    return;
  }

  renderTenders(tenders.filter((tender) => tender.direction === direction));
}

function searchTenders() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  tenderDetails.classList.add("hidden");

  const filtered = tenders.filter((tender) =>
    tender.title.toLowerCase().includes(searchValue) ||
    tender.customer.toLowerCase().includes(searchValue) ||
    tender.direction.toLowerCase().includes(searchValue)
  );

  renderTenders(filtered);
}

function generateProposal(id) {
  const tender = tenders.find((item) => item.id === id);
  const proposalText = document.getElementById(`proposal-${id}`);

  proposalText.innerHTML = "AI өтінім дайындап жатыр...";

  setTimeout(() => {
    proposalText.innerHTML = `
      Құрметті ${tender.customer}, біздің компания ${tender.title} бойынша
      барлық талаптарды орындауға дайын. Біз қажетті құжаттарды ұсынамыз,
      сапалы қызмет көрсетеміз және жұмысты белгіленген мерзімде аяқтаймыз.
    `;
  }, 1200);
}

function downloadProposal(id) {
  const tender = tenders.find((item) => item.id === id);
  const text = `Proposal\n\nTender: ${tender.title}\nCustomer: ${tender.customer}\n\nБіздің компания барлық талаптарды орындауға дайын.`;

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "proposal.txt";
  link.click();
}

function askAI(id) {
  const tender = tenders.find((item) => item.id === id);
  const answer = document.getElementById(`chatAnswer-${id}`);

  answer.classList.remove("hidden");
  answer.innerHTML = "AI жауап дайындап жатыр...";

  setTimeout(() => {
    answer.innerHTML = `
      Бұл тендер бойынша негізгі құжаттар: ${tender.documents.join(", ")}.
      AI match score: ${tender.match}%, тәуекел: ${tender.riskText}.
    `;
  }, 1000);
}

function saveTender() {
  alert("Тендер сақталды!");
}

function applyTender() {
  alert("Өтінім жіберілді! Backend қосылғанда бұл нақты заявка болады.");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function openLogin() {
  document.getElementById("loginModal").classList.remove("hidden");
}

function closeLogin() {
  document.getElementById("loginModal").classList.add("hidden");
}

function loginCompany() {
  alert("Компания профилі сақталды!");
  closeLogin();
}

function openAddTender() {
  document.getElementById("addTenderModal").classList.remove("hidden");
}

function closeAddTender() {
  document.getElementById("addTenderModal").classList.add("hidden");
}

function addTender() {
  const title = document.getElementById("newTitle").value;
  const customer = document.getElementById("newCustomer").value;
  const budget = document.getElementById("newBudget").value;
  const direction = document.getElementById("newDirection").value;

  if (!title || !customer || !budget) {
    alert("Барлық өрісті толтыр!");
    return;
  }

  const newTender = {
    id: Date.now(),
    title,
    direction,
    customer,
    budget,
    deadline: "2026-06-01T18:00:00",
    automation: "AI жаңа тендерді автоматты түрде классификациялады",
    risk: "medium",
    riskText: "Medium Risk",
    match: 74,
    summary: "AI бұл тендерді автоматты түрде талдап, негізгі талаптарды анықтады.",
    recommendation: "AI ұсынысы: қатысуға болады, бірақ құжаттарды тексеру керек.",
    insights: ["AI auto classification", "Орташа тәуекел", "Құжат тексеру керек"],
    documents: ["Компания құжаттары", "Баға ұсынысы", "Тәжірибе құжаты"]
  };

  tenders.unshift(newTender);
  renderTenders(tenders);
  closeAddTender();
}

function fakePdfAnalyze() {
  const status = document.getElementById("pdfStatus");
  status.innerText = "AI PDF талдап жатыр...";

  setTimeout(() => {
    status.innerText = "AI PDF-тен бағыт, дедлайн және құжаттарды анықтады.";
  }, 1400);
}

setInterval(() => {
  renderTenders(tenders);
}, 60000);

renderTenders(tenders);