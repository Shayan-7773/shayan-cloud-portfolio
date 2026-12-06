const projects = {
  airdeck: {eyebrow:"01 / COMPUTER VISION",title:"AirDeck — Gesture-first presentations",description:"A hands-free presentation controller concept. The laptop camera recognizes a small set of intentional hand gestures, while voice commands provide a second control channel.",details:["Gesture vocabulary: swipe left for next, swipe right for previous, victory sign to end, thumbs-up to start.","Voice vocabulary: “next”, “back”, “start” and “end”.","Possible stack: Python, OpenCV, MediaPipe, speech recognition and PowerPoint automation.","Important engineering concerns: debounce, confidence thresholds, lighting, accessibility and accidental-trigger prevention."]},
  srs:{eyebrow:"02 / NLP + REQUIREMENTS",title:"Domain-Aware Requirements Quality Analyzer",description:"An academic software concept for helping reviewers find quality issues in Software Requirements Specification documents, initially focusing on finance-domain language.",details:["Input: TXT and DOCX requirement documents.","Checks: ambiguity, non-verifiability, non-singularity and cross-requirement conflicts.","Output: explanations, improvement suggestions and selected ISO/IEC/IEEE 29148 mapping.","Suggestions should use placeholders for missing facts rather than inventing requirements."]},
  cloud:{eyebrow:"03 / CLOUD ENGINEERING",title:"Cloud Portfolio Infrastructure",description:"This portfolio doubles as a practical cloud-computing deployment exercise. The intended path is source code → Ubuntu VM → Apache → public HTTP endpoint, with monitoring and cleanup.",details:["Azure resources: Resource Group, Ubuntu VM, VNet, subnet, NIC, Public IP and NSG.","Network access: SSH (22) and HTTP (80); keep all other inbound ports closed.","Operations: SSH, Linux diagnostics, Apache service checks, disk inspection and Azure Monitor.","Cost discipline: use a student-eligible low-cost VM, deallocate when idle and delete lab resources after evidence is collected."]},
  horizon:{eyebrow:"04 / RESILIENCE DESIGN",title:"Horizon — Safety Beyond the Storm",description:"An offline-first disaster-response mobile app prototype direction, designed around access to useful emergency information when connectivity is unreliable.",details:["Focus on clear safe-zone information and resilient access to essential guidance.","Design for low-connectivity conditions and straightforward interaction.","Validate map freshness, source reliability, offline synchronization and emergency disclaimers."]},
  quantum:{eyebrow:"05 / QUANTUM COMPUTING",title:"Quantum computing field notes",description:"A learning track for understanding a different computational model. This section represents exploration, not a claim of professional quantum research experience.",details:["Start with qubits, measurement and probability amplitudes.","Build intuition for superposition and entanglement.","Explore single- and multi-qubit gates, circuits and simple algorithms.","Keep mathematical notes and small reproducible circuit experiments."]},
  ai:{eyebrow:"06 / EXPERIMENT STUDIO",title:"Applied AI experiments",description:"A home for small, practical experiments that connect AI capabilities to real user workflows.",details:["Prototype narrowly scoped use cases before adding complexity.","Evaluate outputs, failure cases and user experience.","Document datasets, model choices, limitations and reproducibility."]}
};
document.getElementById("year").textContent = new Date().getFullYear();
const grid = document.getElementById("projectGrid");
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter;
  grid.querySelectorAll(".project-card").forEach(card => card.classList.toggle("hidden", f !== "all" && !card.dataset.category.split(" ").includes(f)));
}));
const dialog = document.getElementById("projectDialog");
document.querySelectorAll(".details-btn").forEach(btn => btn.addEventListener("click", () => {
  const p = projects[btn.dataset.project];
  document.getElementById("dialogEyebrow").textContent = p.eyebrow;
  document.getElementById("dialogTitle").textContent = p.title;
  document.getElementById("dialogDescription").textContent = p.description;
  document.getElementById("dialogDetails").innerHTML = "<ul>" + p.details.map(x => "<li>" + x + "</li>").join("") + "</ul>";
  dialog.showModal();
}));
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
document.getElementById("themeToggle").addEventListener("click", () => document.body.classList.toggle("light"));
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));
const output = document.getElementById("terminalOutput");
const commandInput = document.getElementById("terminalCommand");
const responses = {
  help:"Available commands: about, skills, projects, quantum, cloud, clear",
  about:"Shayan is presented here as a software-focused learner exploring AI, cloud engineering and quantum computing.",
  skills:"Focus areas: software engineering, requirements analysis, programming fundamentals, UI/UX, AI concepts, computer vision and cloud deployment.",
  projects:"Project shelf: AirDeck, Requirements Quality Analyzer, Cloud Portfolio, Horizon, Quantum Field Notes and Applied AI Experiments.",
  quantum:"Quantum learning path: qubits → measurement → superposition → entanglement → gates → circuits → algorithms.",
  cloud:"Cloud lab path: Azure Resource Group → Ubuntu VM → VNet/Subnet → NSG → SSH → Apache → Monitor → Cost cleanup."
};
document.getElementById("terminalForm").addEventListener("submit", e => {
  e.preventDefault();
  const cmd = commandInput.value.trim().toLowerCase();
  if (!cmd) return;
  const line = document.createElement("p"); line.innerHTML = '<span class="prompt">visitor@web:~$</span> ' + cmd.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  output.appendChild(line);
  if (cmd === "clear") output.innerHTML = "";
  else {
    const result = document.createElement("p"); result.className = "term-result";
    result.textContent = responses[cmd] || "Command not found. Type help to see available commands.";
    output.appendChild(result);
  }
  commandInput.value = ""; output.scrollTop = output.scrollHeight;
});
const email = "hello@example.com";
document.getElementById("emailLink").href = "mailto:" + email;
document.getElementById("copyEmail").addEventListener("click", async () => {
  const btn = document.getElementById("copyEmail");
  try { await navigator.clipboard.writeText(email); btn.textContent = "Copied ✓"; }
  catch { btn.textContent = email; }
  setTimeout(() => btn.textContent = "Copy email address", 2200);
});
