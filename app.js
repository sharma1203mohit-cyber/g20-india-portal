// Authorized G20 India Intelligence Dataset
const BRIEFINGS = [
  {
    id: 1,
    pillar: "DPI",
    pillarLabel: "Digital Public Infrastructure",
    title: "India Stack & Global DPI Repository (GDPIR) Adopted by G20",
    date: "New Delhi Summit • Digital Economy Track",
    readTime: "4 Min Briefing",
    summary: "G20 leaders endorsed India's framework for open, interoperable Digital Public Infrastructure alongside the One Future Alliance for low- and middle-income nations.",
    highlights: ["140+ Billion UPI annual transactions benchmark", "GDPIR launched across 50+ participating nations", "Privacy-preserving Data Empowerment architecture"],
    fullText: [
      "During India's G20 Presidency, Digital Public Infrastructure (DPI) moved from a domestic innovation story to an internationally recognized blueprint for inclusive growth. The New Delhi Leaders' Declaration unanimously endorsed the G20 Framework for Systems of Digital Public Infrastructure.",
      "India operationalized the Global Digital Public Infrastructure Repository (GDPIR) to share open-source code, governance standards, and architectural playbooks covering digital identity (Aadhaar-style), fast payments (UPI-style), and consent-based data sharing.",
      "For emerging economies, this reduces deployment costs by up to 70% while preventing vendor lock-in and accelerating direct benefit transfers."
    ]
  },
  {
    id: 2,
    pillar: "TRADE",
    pillarLabel: "IMEC & Global Trade",
    title: "India–Middle East–Europe Economic Corridor (IMEC) Launched",
    date: "Multilateral Connectivity Partnership",
    readTime: "5 Min Briefing",
    summary: "A landmark rail-and-maritime corridor linking India, UAE, Saudi Arabia, Jordan, Israel, and Europe with clean hydrogen pipelines and high-speed data cables.",
    highlights: ["Up to 40% faster transit time vs. traditional routes", "Integrated green hydrogen & submarine fiber optic cables", "Signed by India, US, EU, Saudi Arabia, UAE, France, Germany & Italy"],
    fullText: [
      "Announced on the sidelines of the New Delhi G20 Summit, the India–Middle East–Europe Economic Corridor (IMEC) establishes a dual-corridor network: an East Corridor linking India to the Arabian Gulf and a Northern Corridor linking the Gulf to Europe.",
      "Beyond container rail and port modernization, IMEC embeds parallel infrastructure for clean electricity grids, green hydrogen export pipelines, and high-capacity submarine telecommunications cables.",
      "For Indian exporters and manufacturers, IMEC lowers logistics friction to European and Middle Eastern markets while strengthening supply chain resilience."
    ]
  },
  {
    id: 3,
    pillar: "GREEN",
    pillarLabel: "Green Energy & Climate",
    title: "Global Biofuels Alliance (GBA) & Tripling Renewable Capacity",
    date: "Climate & Sustainability Track",
    readTime: "4 Min Briefing",
    summary: "India spearheaded the Global Biofuels Alliance with 24+ countries and 12 international organizations while securing G20 consensus to triple global renewables by 2030.",
    highlights: ["Target: Triple global renewable energy capacity by 2030", "Green Development Pact adopted unanimously", "Accelerates E20 ethanol & Sustainable Aviation Fuel (SAF)"],
    fullText: [
      "Energy security and climate transition converged in the G20 Green Development Pact. G20 nations committed to pursuing efforts to triple global renewable energy capacity by 2030 and recognized the need for trillions of dollars in clean energy financing for developing countries.",
      "Simultaneously, India launched the Global Biofuels Alliance (GBA) alongside Brazil, the United States, and partner nations to standardize biofuel trade, boost Sustainable Aviation Fuel (SAF), and turn agricultural residues into rural income.",
      "India's own achievement of 20% ethanol blending ahead of schedule served as the operational anchor for the alliance."
    ]
  },
  {
    id: 4,
    pillar: "SOUTH",
    pillarLabel: "Global South & Governance",
    title: "African Union Admitted as Permanent G20 Member",
    date: "Historic Expansion • G21 Era",
    readTime: "3 Min Briefing",
    summary: "Following Prime Minister Narendra Modi's proposal, the 55-nation African Union joined the G20 as a permanent member, amplifying Global South representation.",
    highlights: ["55 African nations represented permanently", "Strengthens Multilateral Development Bank (MDB) reforms", "Voice of Global South Summit insights embedded"],
    fullText: [
      "In one of the most consequential geopolitical decisions in G20 history, the African Union (AU) was admitted as a permanent member at the opening session of the New Delhi Summit.",
      "Backed by consultations from India's Voice of Global South Summits involving 125+ countries, the Declaration also called for bigger, better, and more effective Multilateral Development Banks (MDBs) to unlock concessional climate and SDG finance.",
      "This structural shift ensures that over 1.4 billion African citizens have a direct seat at global macroeconomic decision-making tables."
    ]
  },
  {
    id: 5,
    pillar: "DPI",
    pillarLabel: "Digital Public Infrastructure",
    title: "G20 Crypto-Asset Roadmap & Responsible AI Governance",
    date: "Finance & Digital Ministers Track",
    readTime: "4 Min Briefing",
    summary: "G20 endorsed the IMF–FSB Synthesis Paper on coordinated crypto regulation alongside human-centric, trustworthy AI governance principles.",
    highlights: ["Unified global monitoring for cross-border crypto risks", "Pro-innovation, trustworthy AI guardrails", "Cybersecurity resilience for critical infrastructure"],
    fullText: [
      "Recognizing that digital assets and artificial intelligence transcend national borders, India's G20 Presidency steered the adoption of the IMF–Financial Stability Board (FSB) Synthesis Paper establishing global regulatory and supervisory standards for crypto-assets.",
      "On Artificial Intelligence, G20 leaders reaffirmed commitment to human-centric, transparent, and accountable AI systems that protect intellectual property and bridge the digital divide in developing nations."
    ]
  },
  {
    id: 6,
    pillar: "GREEN",
    pillarLabel: "Green Energy & Climate",
    title: "LiFE (Lifestyle for Environment) & Disaster Resilient Infrastructure",
    date: "Environment & DRR Working Group",
    readTime: "3 Min Briefing",
    summary: "High-Level Principles on Lifestyles for Sustainable Development and a dedicated G20 Working Group on Disaster Risk Reduction pioneered under India's presidency.",
    highlights: ["First-ever G20 Disaster Risk Reduction Working Group", "Circular economy & sustainable consumption principles", "Blue Economy & ocean conservation commitments"],
    fullText: [
      "India institutionalized a brand-new G20 Working Group on Disaster Risk Reduction (DRR), aligning global early-warning systems and resilient infrastructure financing with the Coalition for Disaster Resilient Infrastructure (CDRI).",
      "Additionally, G20 leaders adopted High-Level Principles on Lifestyles for Sustainable Development (LiFE), encouraging circular manufacturing, reduced single-use plastics, and sustainable food systems."
    ]
  }
];

const POLICY_MATRIX = [
  { initiative: "New Delhi Leaders' Declaration", pillar: "SOUTH", pillarLabel: "Global Governance", coalition: "All 21 G20 Members", metric: "83 Paragraphs • 100% Consensus", status: "Adopted" },
  { initiative: "India–Middle East–Europe Corridor (IMEC)", pillar: "TRADE", pillarLabel: "IMEC & Trade", coalition: "India, US, EU, Saudi Arabia, UAE, FR, DE, IT", metric: "~40% Faster Europe–India Transit", status: "MoU Signed" },
  { initiative: "Global Biofuels Alliance (GBA)", pillar: "GREEN", pillarLabel: "Green Energy", coalition: "India, Brazil, US + 24 Nations", metric: "E20 & SAF Global Market Scale-Up", status: "Operational" },
  { initiative: "Global DPI Repository (GDPIR)", pillar: "DPI", pillarLabel: "Digital (DPI)", coalition: "MeitY India + 50+ Countries", metric: "Open-Source Identity & Payment Stack", status: "Live Portal" },
  { initiative: "African Union Permanent Membership", pillar: "SOUTH", pillarLabel: "Global South", coalition: "55 AU Member States + G20", metric: "1.4B+ Citizens Represented", status: "Inducted" },
  { initiative: "Global Renewables Tripling Commitment", pillar: "GREEN", pillarLabel: "Green Energy", coalition: "G20 Energy Transition Track", metric: "3× Renewable Capacity by 2030", status: "Active Target" },
  { initiative: "IMF–FSB Crypto Regulatory Roadmap", pillar: "DPI", pillarLabel: "Digital Finance", coalition: "RBI, IMF, FSB & G20 Central Banks", metric: "Cross-Border Supervision Framework", status: "Implementation" },
  { initiative: "G20 Disaster Risk Reduction Group", pillar: "GREEN", pillarLabel: "Climate Resilience", coalition: "NDMA India + CDRI + UNDRR", metric: "Early Warning Systems for All", status: "Institutionalized" }
];

let activePillar = "ALL";
let sortKey = "initiative";
let sortAsc = true;
let primaryChart = null;
let doughnutChart = null;

// Initialize Portal on Load
document.addEventListener("DOMContentLoaded", () => {
  initCharts();
  setupSlicers();
  renderBriefings();
  renderTable();

  document.getElementById("chartMetricSelect").addEventListener("change", (e) => {
    updatePrimaryChart(e.target.value);
  });

  document.getElementById("tableSearchInput").addEventListener("input", () => {
    renderTable();
  });
});

function setupSlicers() {
  document.querySelectorAll(".pillar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pillar-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePillar = btn.dataset.pillar;
      document.getElementById("activePillarLabel").innerText = btn.innerText.toUpperCase();
      renderBriefings();
      renderTable();
    });
  });
}

function resetAllFilters() {
  activePillar = "ALL";
  document.querySelectorAll(".pillar-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.pillar === "ALL");
  });
  document.getElementById("activePillarLabel").innerText = "ALL PILLARS";
  document.getElementById("tableSearchInput").value = "";
  renderBriefings();
  renderTable();
}

function initCharts() {
  const barCtx = document.getElementById("primaryBarChart").getContext("2d");
  primaryChart = new Chart(barCtx, {
    type: "bar",
    data: {
      labels: ["India", "Indonesia", "China", "Saudi Arabia", "Brazil", "USA", "UK", "Germany"],
      datasets: [{
        label: "Real GDP Growth (%)",
        data: [6.8, 5.1, 4.8, 4.4, 3.0, 2.7, 1.1, 0.8],
        backgroundColor: [
          "#f59e0b", "#38bdf8", "#38bdf8", "#38bdf8", "#38bdf8", "#64748b", "#64748b", "#64748b"
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0f172a",
          borderColor: "#f59e0b",
          borderWidth: 1
        }
      },
      scales: {
        x: { ticks: { color: "#cbd5e1", font: { weight: "bold" } }, grid: { display: false } },
        y: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(51,65,85,0.45)" } }
      }
    }
  });

  const doughCtx = document.getElementById("pillarDoughnutChart").getContext("2d");
  doughnutChart = new Chart(doughCtx, {
    type: "doughnut",
    data: {
      labels: ["Green Energy & Climate", "Global South & MDB Reform", "Digital Public Infra (DPI)", "IMEC & Sustainable Trade"],
      datasets: [{
        data: [32, 28, 22, 18],
        backgroundColor: ["#10b981", "#a855f7", "#f59e0b", "#38bdf8"],
        borderColor: "#0f172a",
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      onClick: (_, elements) => {
        if (!elements.length) return;
        const map = ["GREEN", "SOUTH", "DPI", "TRADE"];
        const chosen = map[elements[0].index];
        const targetBtn = document.querySelector(`.pillar-btn[data-pillar="${chosen}"]`);
        if (targetBtn) targetBtn.click();
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: "#cbd5e1", boxWidth: 12, padding: 14, font: { size: 11 } }
        }
      }
    }
  });
}

function updatePrimaryChart(metric) {
  if (!primaryChart) return;
  if (metric === "digitalShare") {
    primaryChart.data.labels = ["India (UPI)", "Brazil (PIX)", "China", "Thailand", "South Korea", "USA", "UK", "Japan"];
    primaryChart.data.datasets[0].label = "Annual Real-Time Payments (Billions)";
    primaryChart.data.datasets[0].data = [142.0, 44.5, 22.8, 20.4, 9.6, 4.1, 4.5, 2.3];
  } else {
    primaryChart.data.labels = ["India", "Indonesia", "China", "Saudi Arabia", "Brazil", "USA", "UK", "Germany"];
    primaryChart.data.datasets[0].label = "Real GDP Growth (%)";
    primaryChart.data.datasets[0].data = [6.8, 5.1, 4.8, 4.4, 3.0, 2.7, 1.1, 0.8];
  }
  primaryChart.update();
}

function renderBriefings() {
  const grid = document.getElementById("briefingsGrid");
  const filtered = activePillar === "ALL"
    ? BRIEFINGS
    : BRIEFINGS.filter((b) => b.pillar === activePillar);

  document.getElementById("articleCountBadge").innerText = `Showing ${filtered.length} Briefing${filtered.length === 1 ? "" : "s"}`;

  grid.innerHTML = filtered.map((item) => `
    <article class="bi-card p-5 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 text-[11px] font-bold">
          <span class="px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-400 uppercase tracking-wider">${item.pillarLabel}</span>
          <span class="text-slate-400">${item.readTime}</span>
        </div>
        <h4 class="text-base font-extrabold text-white mt-3 leading-snug">${item.title}</h4>
        <p class="text-xs text-slate-300 mt-2 leading-relaxed">${item.summary}</p>
        <ul class="mt-3 space-y-1 text-[11px] text-emerald-300">
          ${item.highlights.map((h) => `<li>• ${h}</li>`).join("")}
        </ul>
      </div>
      <div class="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
        <span class="text-[11px] text-slate-400">${item.date}</span>
        <button onclick="openBriefing(${item.id})" class="text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer">
          Read Full Analysis →
        </button>
      </div>
    </article>
  `).join("");
}

function renderTable() {
  const query = document.getElementById("tableSearchInput").value.trim().toLowerCase();
  let rows = POLICY_MATRIX.filter((r) => {
    const matchesPillar = activePillar === "ALL" || r.pillar === activePillar;
    const matchesQuery = !query || Object.values(r).some((v) => String(v).toLowerCase().includes(query));
    return matchesPillar && matchesQuery;
  });

  rows.sort((a, b) => {
    const valA = String(a[sortKey]).toLowerCase();
    const valB = String(b[sortKey]).toLowerCase();
    return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
  });

  const tbody = document.getElementById("policyTableBody");
  tbody.innerHTML = rows.map((r) => `
    <tr class="hover:bg-slate-800/50 transition">
      <td class="p-3.5 font-bold text-white">${r.initiative}</td>
      <td class="p-3.5 text-amber-300 font-semibold">${r.pillarLabel}</td>
      <td class="p-3.5 text-slate-300">${r.coalition}</td>
      <td class="p-3.5 font-mono text-sky-300">${r.metric}</td>
      <td class="p-3.5">
        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          ${r.status}
        </span>
      </td>
    </tr>
  `).join("");
}

function sortTable(key) {
  if (sortKey === key) {
    sortAsc = !sortAsc;
  } else {
    sortKey = key;
    sortAsc = true;
  }
  renderTable();
}

function openBriefing(id) {
  const item = BRIEFINGS.find((b) => b.id === id);
  if (!item) return;
  document.getElementById("modalPillar").innerText = item.pillarLabel;
  document.getElementById("modalTitle").innerText = item.title;
  document.getElementById("modalMeta").innerText = `${item.date} • ${item.readTime}`;
  document.getElementById("modalBody").innerHTML = item.fullText.map((p) => `<p>${p}</p>`).join("");
  document.getElementById("briefingModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("briefingModal").classList.add("hidden");
}