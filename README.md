# Sentinel: Cross-Platform Drug Trafficking Intelligence Dashboard

Sentinel is a simulated intelligence analytics and investigation dashboard designed to demonstrate how modern law enforcement, cybercrime units, and OSINT researchers identify the real-world actors behind illegal drug trafficking operations across messaging and social media platforms (Telegram, WhatsApp, Instagram).

> [!NOTE]
> **Academic Purpose:** This project functions as an educational simulation. It illustrates data aggregation, natural language processing keywords, cross-platform link analysis, and suspect profiling workflows using mock datasets and algorithms. It does not actively scrap real-world APIs or breach individual privacy bounds.

---

## 🛠️ Technological Architecture

1. **Frontend Interface**:
   - Modern HTML5, CSS3, ES6 JavaScript Modules.
   - Fully custom glassmorphic Cyber-Security UI styled without bulky frameworks.
   - Interactive charts built on top of **Chart.js** via CDN.
   - Interactive canvas-based dynamic network visualization.

2. **Core OSINT Methodologies Simulated**:
   - **Cross-Platform Stylometry**: Pattern analysis of writing styles, specific narcotics vocabulary, emoji frequency, and temporal patterns.
   - **Entity Extraction**: Parsing messages for specific crypto addresses (BTC, USDT, Monero), phone numbers, usernames, and location clues.
   - **Link Analysis**: Correlating profiles on different networks using overlap matrices (metadata, overlapping schedules, shared contact networks).
   - **Network Graph Analysis**: Delineating relationships between Admins, Distributors, Recruiters, and Customers.

---

## 🚀 How to Run

1. Open the project root folder.
2. Double-click `index.html` to open it directly in any modern browser, or run a local HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Navigate to `http://localhost:8000`.

---

## 📁 File Structure

- `index.html`: Main shell of the analytics suite.
- `css/styles.css`: Police dark/amber dashboard aesthetics.
- `js/data.js`: Rich pre-configured intelligence logs, suspects database, and network edges.
- `js/charts.js`: Interactive graph visualizations using Chart.js.
- `js/graph.js`: Dynamic interactive SVG/Canvas intelligence network model.
- `js/correlation.js`: Text stylometry similarity metrics logic.
- `js/app.js`: Master workflow management and report export simulator.
