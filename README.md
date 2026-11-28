<h1 align="center">CCST Networking (100-150) Revision Workbench</h1>

<div align="center">

  [![Status](https://img.shields.io/badge/status-active-success.svg)]()
  [![Exam](https://img.shields.io/badge/Cisco-CCST%20100--150-049fd9.svg)](https://learningnetwork.cisco.com/s/ccst-networking-exam-topics)
  [![GitHub Issues](https://img.shields.io/github/issues/silatanui/CCST.svg)](https://github.com/silatanui/CCST/issues)
  [![GitHub Pull Requests](https://img.shields.io/github/issues-pr/silatanui/CCST.svg)](https://github.com/silatanui/CCST/pulls)
  [![Zero Build](https://img.shields.io/badge/build-none%20(static%20ES%20modules)-blue.svg)]()

</div>

---

<p align="center">
  A self-contained browser revision workbench for the Cisco Certified Support Technician (CCST) Networking (100-150) exam: 98 questions covering all 25 official objectives, a 50-minute timed exam simulator, a photo-based device primer, and IPv4 subnetting drills.
</p>

<p align="center">
  <img src="./docs/preview.png" alt="CCST Networking 100-150 Workbench preview" width="900">
</p>

## Table of Contents

- [About](#about)
- [Getting Started](#getting_started)
- [Project Structure](#project_structure)
- [Usage](#usage)
- [Running the Tests](#tests)
- [Deployment](#deployment)
- [Built Using](#built_using)
- [Companion Repository](#companion)
- [Authors](#authors)
- [Acknowledgements](#acknowledgements)

## About <a name="about"></a>

**CCST Networking (100-150) Revision Workbench** is a lightweight, offline-friendly study application built with plain HTML, CSS, and native JavaScript ES modules. There are no frameworks to install and no build step to run — serve the folder over HTTP and open it in any modern browser.

All progress (mastered questions, missed queue, last exam score, primer checks, and subnetting streaks) is persisted locally in `localStorage`.

### Official Blueprint Coverage (98 Questions, Objectives 1.1–6.3)

| Domain | Objectives | Questions | Key Topics Covered |
| --- | --- | --- | --- |
| **1.0 Standards and Concepts** | `1.1–1.5` | 16 | OSI & TCP/IP models, bandwidth vs. throughput, latency, iPerf, LAN/WAN/MAN/CAN/PAN/WLAN, topologies, cloud (SaaS/PaaS/IaaS, hybrid), TCP/UDP, HTTP/S, DNS, DHCP, FTP/SFTP/TFTP, ICMP, NTP |
| **2.0 Addressing and Subnet Formats** | `2.1–2.3` | 16 | Private (RFC 1918) vs. public IPv4, address classes, APIPA, NAT, CIDR slash notation, subnet calculators, broadcast domains, IPv6 Global/Link-Local/ULA/Multicast/Loopback & `/64` prefixes |
| **3.0 Endpoints and Media Types** | `3.1–3.4` | 16 | Copper (UTP/STP), fiber, coax, RJ-45, RJ-11, LC/SC connectors, Wi-Fi (2.4/5/6 GHz) vs. cellular vs. wired, interference, IoT/IP phones/printers/servers, Windows/Linux/macOS/iOS/Android connectivity |
| **4.0 Infrastructure** | `4.1–4.5` | 16 | Cisco status LEDs (green, amber, off), cabling from diagrams, patch panels & UPS, Console/Serial/Ethernet/SFP/USB/PoE ports, default gateway, L2 vs. L3 switches, MAC tables, MAC filtering, VLANs |
| **5.0 Diagnosing Problems** | `5.1–5.5` | 18 | Help desk ticketing, prioritization & methodology, Wireshark `.pcap` captures, `ping`/`ipconfig`/`ifconfig`/`ip`/`tracert`/`nslookup`, firewall effects, RDP/SSH/Telnet/VPN/Console/NMS/Meraki/scripts, Cisco privilege levels (`>`/`#`), `?`/`Tab`, and all `show` commands |
| **6.0 Security** | `6.1–6.3` | 16 | Firewall permit/deny rules & implicit deny, CIA triad, AAA, MFA, encryption & certificates, password complexity, Active Directory, spam/phishing/malware/DoS, WPA/WPA2/WPA3 Personal vs. Enterprise |

## Getting Started <a name="getting_started"></a>

These instructions get a local copy running on your machine for studying or development. Because the app uses native ES modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` directly via `file://`.

### Prerequisites

You only need a modern web browser and **any one** local static server:

- **XAMPP / Apache** (place the repo inside `htdocs/CCST`)
- **Python 3** (`python -m http.server`)
- **Node.js** (`npx serve`) or VS Code **Live Server**

### Installing

1. Clone the repository:

```bash
git clone https://github.com/silatanui/CCST.git
cd CCST
```

2. Start a local static server (pick one):

```bash
# Option A: Python 3
python -m http.server 8000

# Option B: Node.js
npx serve .
```

3. Open the app in your browser:

```text
http://localhost:8000
```

*(If using XAMPP under `C:\xampp\htdocs\CCST`, open `http://localhost/CCST/`.)*

## Project Structure <a name="project_structure"></a>

```text
CCST/
├── index.html                  # Application shell, sidebar, topbar, and view containers
├── styles/
│   ├── tokens.css              # Design tokens (OKLCH colors, typography, spacing, radii)
│   ├── base.css                # Reset, typography defaults, and shared primitives
│   └── app.css                 # Layout, topic cards, quiz stage, exam sim, and responsive rules
├── scripts/
│   └── app.js                  # SPA router, CCST topic quizzes, timed exam sim, primer, and subnetting lab
├── data/
│   ├── ccst-questions.js       # 6 official CCST domains and 98 revision questions (objectives 1.1–6.3)
│   ├── primer.js               # 4 Device & Topology Primer modules (27 lessons, 32 quiz items)
│   └── primer-media.js         # Attribution and local paths for Wikimedia Commons hardware/diagram images
├── assets/
│   ├── world-network.svg       # Subtle animated world-map background
│   └── primer/                 # Local CC/PD hardware photos and topology diagrams
├── tools/
│   ├── fetch-primer-images.mjs # Script to refresh/verify Wikimedia Commons media assets
│   └── build-world-map.mjs     # Generator for assets/world-network.svg
└── docs/
    └── preview.png             # Screenshot used in this README
```

## Usage <a name="usage"></a>

- **CCST topics:** Practice by individual domain (16–18 questions each), run a Mixed drill (20, 30, or 40 questions), or clear your **Missed** queue. Answers and explanations appear at the end of every quiz.
- **Exam sim:** Choose **Quick mock (20 questions / 25 min)**, **Full exam (45 questions / 50 min)** matching real Cisco 100-150 pacing, or an **Extended 60-question drill (65 min)**. Questions are balanced across all 6 domains, with a countdown timer, flag-for-review navigator, auto-grade on timeout, and full domain breakdown.
- **Device primer:** Study real photos of routers, switches, firewalls, cables, and topologies before taking each module's separate check.
- **Subnetting lab:** Practice infinite IPv4 subnetting drills across Basic (`/24–/30`), Intermediate (`/16–/23`), and Advanced tiers.
- **Keyboard shortcuts:**
  - Topic quizzes: `1`–`4` select an option, `Enter` advances to the next question.
  - Exam sim: `1`–`4` select an option, `F` flags for review, `Enter` goes to the next question.
- **Direct URLs:** Bookmark `?view=ccst`, `?view=exam`, `?view=primer`, `?view=subnet`, or `?view=resources`.

## Running the Tests <a name="tests"></a>

Verify JavaScript module syntax and question integrity with Node.js:

```bash
node --check scripts/app.js
node --check data/ccst-questions.js
node --check data/primer.js
```

## Deployment <a name="deployment"></a>

Because there is no build step, the repository deploys directly to any static host:

- **GitHub Pages:** In repository **Settings → Pages**, set the source to the `main` branch (`/` root) and save.
- **Netlify / Vercel / Cloudflare Pages:** Connect the repository with no build command and publish directory `.`.

## Built Using <a name="built_using"></a>

- **HTML5 & Semantic ARIA** — Accessible tabbed workbench layout
- **CSS3 (OKLCH Design Tokens)** — Flat, high-contrast engineering ledger UI
- **Vanilla JavaScript (ES Modules)** — Zero runtime dependencies
- **Wikimedia Commons** — Creative Commons & Public Domain device photography and diagrams (attributed inline)

## Companion Repository <a name="companion"></a>

Ready to move from entry-level CCST to associate-level CCNA? Check out the companion repository:

- **[CCNA 200-301 Exam Workbench](https://github.com/silatanui/CCNA)** — 120 questions across all 6 CCNA domains, 20 interactive Packet Tracer CLI labs, timed exam simulations, and CLI flashcards.

## Authors <a name="authors"></a>

- [@silatanui](https://github.com/silatanui) — Project creator and maintainer

## Acknowledgements <a name="acknowledgements"></a>

- [Cisco CCST Networking (100-150) Exam Topics](https://learningnetwork.cisco.com/s/ccst-networking-exam-topics) — Official blueprint structure
- [Wikimedia Commons](https://commons.wikimedia.org/) — Open-licensed networking hardware photos and topology diagrams
- [The Documentation Compendium](https://github.com/race2infinity/The-Documentation-Compendium) — README structure and documentation guidelines
