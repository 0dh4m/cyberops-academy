/**
 * Copyright (C) 2026 Adham Cherkaoui Eddeqaqi (0dh4m). All rights reserved.
 * Proprietary and confidential. Unauthorized copying or distribution is strictly prohibited.
 * Author: Adham Cherkaoui Eddeqaqi (0dh4m) <0dh4mm@gmail.com>
 * GitHub: https://github.com/0dh4m
 */

/**
 * CyberOps Academy - Visual CIDR & Subnet Calculator Lab
 * IPv4 subnet calculation, 32-bit binary bitmask stream, RFC 1918 scope,
 * and a 50-scenario practice drill engine.
 */
const SubnetLab = {
  drills: [],
  drillPos: 0,
  drillScore: 0,
  drillAnswered: 0,
  activeDrill: null,

  init() {
    const ipInput = document.getElementById("subnet-ip-input");
    const cidrSlider = document.getElementById("subnet-cidr-slider");
    const cidrVal = document.getElementById("subnet-cidr-val");

    const update = () => {
      if (cidrVal && cidrSlider) cidrVal.innerText = "/" + cidrSlider.value;
      this.calculate();
    };

    if (ipInput) ipInput.addEventListener("input", update);
    if (cidrSlider) cidrSlider.addEventListener("input", update);

    // Initial calculation
    this.calculate();

    // Calculator / drills mode switch
    document.querySelectorAll("[data-subnet-mode]").forEach(btn => {
      btn.addEventListener("click", () => this.switchMode(btn.dataset.subnetMode));
    });

    // Drill controls
    const checkBtn = document.getElementById("subnet-drill-check");
    const nextBtn = document.getElementById("subnet-drill-next");
    const solutionBtn = document.getElementById("subnet-drill-solution");
    const answerInput = document.getElementById("subnet-drill-answer");

    if (checkBtn) checkBtn.addEventListener("click", () => this.checkDrill());
    if (nextBtn) nextBtn.addEventListener("click", () => this.nextDrill());
    if (solutionBtn) solutionBtn.addEventListener("click", () => this.revealDrill());
    if (answerInput) {
      answerInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          this.checkDrill();
        }
      });
    }

    this.drills = Array.isArray(window.SubnettingDrills) ? window.SubnettingDrills.slice() : [];
    this.shuffleDrills();
    this.drillPos = 0;
    if (this.drills.length) this.loadDrill(0);
  },

  compute(ipStr, cidr) {
    const ipParts = String(ipStr).split(".").map(Number);
    if (ipParts.length !== 4 || ipParts.some(p => isNaN(p) || p < 0 || p > 255) || cidr < 0 || cidr > 32) {
      return { valid: false };
    }

    const ipInt = (ipParts[0] << 24) | (ipParts[1] << 16) | (ipParts[2] << 8) | ipParts[3];
    const maskInt = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;

    const intToIp = (num) => [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255
    ].join(".");

    const totalHosts = Math.pow(2, 32 - cidr);
    const usableHosts = cidr >= 31 ? (cidr === 31 ? 2 : 1) : Math.max(0, totalHosts - 2);
    const firstHost = cidr >= 31 ? intToIp(netInt) : intToIp(netInt + 1);
    const lastHost = cidr >= 31 ? intToIp(bcastInt) : intToIp(bcastInt - 1);

    let ipClass = "A";
    if (ipParts[0] >= 128 && ipParts[0] <= 191) ipClass = "B";
    else if (ipParts[0] >= 192 && ipParts[0] <= 223) ipClass = "C";
    else if (ipParts[0] >= 224 && ipParts[0] <= 239) ipClass = "D (Multicast)";
    else if (ipParts[0] >= 240) ipClass = "E (Experimental)";

    let isPrivate = false;
    if (ipParts[0] === 10) isPrivate = true;
    else if (ipParts[0] === 172 && ipParts[1] >= 16 && ipParts[1] <= 31) isPrivate = true;
    else if (ipParts[0] === 192 && ipParts[1] === 168) isPrivate = true;

    return {
      valid: true,
      ipParts,
      cidr,
      ipInt,
      netIp: intToIp(netInt),
      maskIp: intToIp(maskInt),
      bcastIp: intToIp(bcastInt),
      firstHost,
      lastHost,
      totalHosts,
      usableHosts,
      ipClass,
      isPrivate,
      ipBin: ipParts.map(p => p.toString(2).padStart(8, "0")).join("")
    };
  },

  calculate() {
    const ipStr = document.getElementById("subnet-ip-input")?.value.trim() || "192.168.1.100";
    const cidr = parseInt(document.getElementById("subnet-cidr-slider")?.value || "24", 10);
    const resBox = document.getElementById("subnet-result-box");
    if (!resBox) return;

    const data = this.compute(ipStr, cidr);
    if (!data.valid) {
      resBox.innerHTML = `<div class="error-msg">❌ Invalid IPv4 address format. Please enter an address like 192.168.1.100</div>`;
      return;
    }

    let visualBitsHtml = "";
    for (let i = 0; i < 32; i++) {
      if (i > 0 && i % 8 === 0) visualBitsHtml += '<span class="bit-sep">.</span>';
      const isNet = i < data.cidr;
      visualBitsHtml += `<span class="bit ${isNet ? "bit-net" : "bit-host"}">${data.ipBin[i]}</span>`;
    }

    resBox.innerHTML = `
      <div class="subnet-summary-grid">
        <div class="sub-metric">
          <span class="sub-label">Network Address (Adresse Réseau):</span>
          <span class="sub-val net-val">${data.netIp} /${data.cidr}</span>
        </div>
        <div class="sub-metric">
          <span class="sub-label">Subnet Mask (Masque de Sous-Réseau):</span>
          <span class="sub-val">${data.maskIp}</span>
        </div>
        <div class="sub-metric">
          <span class="sub-label">Broadcast Address (Adresse de Diffusion):</span>
          <span class="sub-val bcast-val">${data.bcastIp}</span>
        </div>
        <div class="sub-metric">
          <span class="sub-label">Usable Host Range (Plage d'Hôtes Valides):</span>
          <span class="sub-val">${data.firstHost} ➔ ${data.lastHost}</span>
        </div>
        <div class="sub-metric">
          <span class="sub-label">Usable Hosts (Nombre d'Hôtes Utilisables):</span>
          <span class="sub-val host-count-val">${data.usableHosts.toLocaleString()} hosts</span>
        </div>
        <div class="sub-metric">
          <span class="sub-label">Type & Class (Classe et Portée IP):</span>
          <span class="sub-val">Class ${data.ipClass} • ${data.isPrivate ? "🔒 Private (RFC 1918)" : "🌐 Public Internet"}</span>
        </div>
      </div>

      <div class="binary-bits-container">
        <div class="bits-title">Binary Bitmask Stream (Représentation Binaire des 32 Bits):</div>
        <div class="bits-stream">${visualBitsHtml}</div>
        <div class="bits-legend">
          <span class="legend-item"><span class="legend-color net"></span> Network Bits (${data.cidr})</span>
          <span class="legend-item"><span class="legend-color host"></span> Host Bits (${32 - data.cidr})</span>
        </div>
      </div>
    `;
  },

  switchMode(mode) {
    document.querySelectorAll("[data-subnet-mode]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.subnetMode === mode);
    });
    document.getElementById("subnet-calc-mode")?.classList.toggle("hidden", mode !== "calc");
    document.getElementById("subnet-drills-mode")?.classList.toggle("hidden", mode !== "drills");
  },

  shuffleDrills() {
    for (let i = this.drills.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.drills[i], this.drills[j]] = [this.drills[j], this.drills[i]];
    }
  },

  typesFor(cidr) {
    if (cidr >= 31) return ["network", "mask", "hosts"];
    return ["network", "broadcast", "first", "last", "hosts", "mask"];
  },

  loadDrill(position) {
    const source = this.drills[position];
    if (!source) return;
    const data = this.compute(source.ip, source.cidr);
    if (!data.valid) return;

    const types = this.typesFor(source.cidr);
    const type = types[Math.floor(Math.random() * types.length)];

    this.drillPos = position;
    this.activeDrill = {
      id: source.id,
      ip: source.ip,
      cidr: source.cidr,
      type,
      done: false,
      answered: false,
      ...data
    };

    this.renderDrill();
  },

  questionFor(drill) {
    const target = `${drill.ip}/${drill.cidr}`;
    switch (drill.type) {
      case "network": return `What is the network address of ${target}?`;
      case "broadcast": return `What is the broadcast address of ${target}?`;
      case "first": return `What is the first usable host address in ${target}?`;
      case "last": return `What is the last usable host address in ${target}?`;
      case "hosts": return `How many usable host addresses does ${target} provide?`;
      case "mask": return `What is the subnet mask for /${drill.cidr}?`;
      default: return `Analyse ${target}.`;
    }
  },

  expectedFor(drill) {
    switch (drill.type) {
      case "network": return drill.netIp;
      case "broadcast": return drill.bcastIp;
      case "first": return drill.firstHost;
      case "last": return drill.lastHost;
      case "hosts": return String(drill.usableHosts);
      case "mask": return drill.maskIp;
      default: return "";
    }
  },

  hintFor(drill) {
    if (drill.type === "hosts") {
      return "Usable hosts = 2^(32 - prefix) - 2. For /31 and /32 the rule changes.";
    }
    if (drill.type === "mask") {
      return "Build the mask from the prefix: 8 bits per octet, then convert each octet to decimal.";
    }
    return "Block size = 256 - the mask octet. The network starts on a multiple of the block size.";
  },

  normalize(value) {
    return String(value).trim().toLowerCase().replace(/\s+/g, "");
  },

  renderDrill() {
    const drill = this.activeDrill;
    if (!drill) return;

    const indexEl = document.getElementById("subnet-drill-index");
    const scoreEl = document.getElementById("subnet-drill-score");
    const questionEl = document.getElementById("subnet-drill-question");
    const inputEl = document.getElementById("subnet-drill-answer");
    const feedbackEl = document.getElementById("subnet-drill-feedback");
    const barEl = document.getElementById("subnet-drill-bar");

    if (indexEl) indexEl.innerText = `${this.drillPos + 1} / ${this.drills.length}`;
    if (scoreEl) scoreEl.innerText = `${this.drillScore} / ${this.drillAnswered}`;
    if (questionEl) questionEl.innerText = this.questionFor(drill);
    if (feedbackEl) {
      feedbackEl.innerHTML = "";
      feedbackEl.className = "subnet-drill-feedback";
    }
    if (inputEl) {
      inputEl.value = "";
      inputEl.disabled = false;
      inputEl.focus();
    }
    if (barEl) {
      const pct = this.drills.length ? Math.round((this.drillPos / this.drills.length) * 100) : 0;
      barEl.style.width = `${pct}%`;
    }
  },

  checkDrill() {
    const drill = this.activeDrill;
    const inputEl = document.getElementById("subnet-drill-answer");
    const feedbackEl = document.getElementById("subnet-drill-feedback");
    if (!drill || drill.done || !inputEl || !feedbackEl) return;

    const value = inputEl.value;
    if (!value.trim()) {
      feedbackEl.className = "subnet-drill-feedback warn";
      feedbackEl.innerHTML = "Type an answer first, or use <strong>Show answer</strong>.";
      return;
    }

    const expected = this.expectedFor(drill);
    const isCorrect = this.normalize(value) === this.normalize(expected);

    if (!drill.answered) {
      drill.answered = true;
      this.drillAnswered++;
    }

    if (isCorrect) {
      drill.done = true;
      this.drillScore++;
      if (window.CyberState) window.CyberState.addXP(5, "Subnetting drill");
      inputEl.disabled = true;
      feedbackEl.className = "subnet-drill-feedback ok";
      feedbackEl.innerHTML = `✓ Correct. <strong>${expected}</strong>. ${this.explain(drill)}`;
    } else {
      feedbackEl.className = "subnet-drill-feedback err";
      feedbackEl.innerHTML = `✗ Not yet. ${this.hintFor(drill)}`;
    }

    const scoreEl = document.getElementById("subnet-drill-score");
    if (scoreEl) scoreEl.innerText = `${this.drillScore} / ${this.drillAnswered}`;
  },

  revealDrill() {
    const drill = this.activeDrill;
    const feedbackEl = document.getElementById("subnet-drill-feedback");
    const inputEl = document.getElementById("subnet-drill-answer");
    if (!drill || !feedbackEl) return;

    const expected = this.expectedFor(drill);
    if (!drill.answered) {
      drill.answered = true;
      this.drillAnswered++;
    }
    drill.done = true;
    if (inputEl) inputEl.disabled = true;

    feedbackEl.className = "subnet-drill-feedback warn";
    feedbackEl.innerHTML = `Answer: <strong>${expected}</strong>. ${this.explain(drill)}`;

    const scoreEl = document.getElementById("subnet-drill-score");
    if (scoreEl) scoreEl.innerText = `${this.drillScore} / ${this.drillAnswered}`;
  },

  explain(drill) {
    if (drill.type === "hosts") {
      return `With /${drill.cidr}, ${32 - drill.cidr} host bits remain: 2^${32 - drill.cidr} = ${drill.totalHosts} addresses, and ${drill.usableHosts} are usable.`;
    }
    if (drill.type === "mask") {
      return `/${drill.cidr} corresponds to ${drill.maskIp}.`;
    }
    return `The block is ${drill.netIp}/${drill.cidr}, with broadcast ${drill.bcastIp} and usable range ${drill.firstHost} – ${drill.lastHost}.`;
  },

  nextDrill() {
    if (!this.drills.length) return;
    const next = (this.drillPos + 1) % this.drills.length;
    if (next === 0) {
      this.shuffleDrills();
      this.drillScore = 0;
      this.drillAnswered = 0;
    }
    this.loadDrill(next);
  }
};

window.SubnetLab = SubnetLab;
