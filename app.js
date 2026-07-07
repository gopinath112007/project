/**
 * Sentinel Core Application logic
 * Directs events, simulation intervals, searches, tab bindings, and report exports.
 * Exposed globally on window.SentinelApp
 */

window.SentinelApp = {
    activeSuspectId: 'SUS-001',
    isSimulationRunning: true,
    simulationIntervalId: null,
    simulationSpeed: 5000, // milliseconds between logs
    messageIndex: 0,

    init() {
        // Initialize clock
        this.startClock();

        // Load suspects into left sidebar
        this.renderSuspectsList();
        this.selectSuspect(this.activeSuspectId);

        // Bind panel tabs
        this.bindTabs();

        // Bind interactive elements
        this.bindEvents();

        // Start live feed simulation
        this.startFeedSimulation();

        // Initialize Canvas Graph & Charts.js
        window.SentinelGraph.init('networkGraphCanvas', 'node-hover-card');
        window.SentinelCharts.init('platformChart', 'drugChart', 'trafficChart');
    },

    startClock() {
        const clockEl = document.getElementById('live-clock');
        const updateClock = () => {
            const now = new Date();
            clockEl.textContent = now.toUTCString().replace('GMT', 'UTC');
        };
        setInterval(updateClock, 1000);
        updateClock();
    },

    bindTabs() {
        document.querySelectorAll('.tabs').forEach(tabBar => {
            tabBar.querySelectorAll('.tab-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const tabId = btn.getAttribute('data-tab');
                    
                    // Deactivate sibling buttons & content
                    tabBar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    const container = tabBar.parentElement;
                    container.querySelectorAll('.tab-content').forEach(content => {
                        if (content.id === tabId) {
                            content.classList.add('active');
                        } else {
                            content.classList.remove('active');
                        }
                    });

                    // Trigger canvas resize or redraw if graph tab is activated
                    if (tabId === 'graph-tab') {
                        setTimeout(() => {
                            window.SentinelGraph.resizeCanvas();
                        }, 50);
                    }
                });
            });
        });
    },

    renderSuspectsList(filterQuery = '') {
        const container = document.getElementById('suspects-list-container');
        container.innerHTML = '';
        const suspects = window.SentinelData.MOCK_SUSPECTS;
        const query = filterQuery.toLowerCase().trim();

        const filtered = suspects.filter(s => {
            if (!query) return true;
            
            // Search username tags
            const tg = s.platforms.telegram?.username?.toLowerCase() || '';
            const ig = s.platforms.instagram?.username?.toLowerCase() || '';
            const wa = s.platforms.whatsapp?.number?.toLowerCase() || '';
            
            // Search crypto wallets
            const wallets = s.cryptoWallets.map(w => w.address.toLowerCase()).join(' ');

            return s.codename.toLowerCase().includes(query) ||
                   s.realName.toLowerCase().includes(query) ||
                   s.location.toLowerCase().includes(query) ||
                   tg.includes(query) ||
                   ig.includes(query) ||
                   wa.includes(query) ||
                   wallets.includes(query);
        });

        document.getElementById('target-count').textContent = `${filtered.length} Targets`;

        if (filtered.length === 0) {
            container.innerHTML = `<div style="padding:15px; text-align:center; color:#5e6f80; font-size:12px;">No matching targets found.</div>`;
            return;
        }

        filtered.forEach(s => {
            const card = document.createElement('div');
            card.className = `suspect-card ${s.id === this.activeSuspectId ? 'active' : ''}`;
            card.dataset.id = s.id;
            
            let threatClass = 'level-medium';
            if (s.threatLevel === 'Critical') threatClass = 'level-critical';
            else if (s.threatLevel === 'High') threatClass = 'level-high';
            else if (s.threatLevel === 'Low') threatClass = 'level-low';

            card.innerHTML = `
                <div class="suspect-info">
                    <h4>${s.codename}</h4>
                    <p>${s.realName} &bull; ${s.location}</p>
                </div>
                <div class="suspect-risk">
                    <span class="risk-level ${threatClass}">${s.threatLevel}</span>
                    <span class="risk-score">Score: ${s.riskScore}</span>
                </div>
            `;

            card.addEventListener('click', () => {
                document.querySelectorAll('.suspect-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.selectSuspect(s.id);
            });

            container.appendChild(card);
        });
    },

    selectSuspect(id) {
        this.activeSuspectId = id;
        const s = window.SentinelData.MOCK_SUSPECTS.find(x => x.id === id);
        if (!s) return;

        // Threat class
        let threatClass = 'level-medium';
        if (s.threatLevel === 'Critical') threatClass = 'level-critical';
        else if (s.threatLevel === 'High') threatClass = 'level-high';
        else if (s.threatLevel === 'Low') threatClass = 'level-low';

        // Update Dossier panels
        const threatIndicator = document.getElementById('dossier-threat');
        threatIndicator.textContent = s.threatLevel.toUpperCase();
        threatIndicator.className = `dossier-threat ${threatClass}`;

        document.getElementById('dossier-codename').textContent = s.codename;
        document.getElementById('dossier-realname').textContent = s.realName;
        document.getElementById('dossier-location').textContent = s.location;
        document.getElementById('dossier-ip').textContent = s.ipAddress;
        document.getElementById('dossier-fingerprint').textContent = s.deviceFingerprint;
        document.getElementById('dossier-notes').textContent = s.notes;

        document.getElementById('dossier-tg').textContent = s.platforms.telegram?.username || 'N/A';
        document.getElementById('dossier-ig').textContent = s.platforms.instagram?.username || 'N/A';
        document.getElementById('dossier-wa').textContent = s.platforms.whatsapp?.number || 'N/A';

        // Wallets
        const walletContainer = document.getElementById('dossier-wallets');
        walletContainer.innerHTML = '';
        if (s.cryptoWallets.length === 0) {
            walletContainer.innerHTML = `<div style="font-size:10px; color:#5e6f80;">No registered wallets discovered.</div>`;
        } else {
            s.cryptoWallets.forEach(w => {
                const item = document.createElement('div');
                item.className = 'wallet-item';
                item.innerHTML = `
                    <span><strong>${w.asset}:</strong> <span class="address" title="${w.address}">${w.address}</span></span>
                    <span class="balance">${w.balance}</span>
                `;
                walletContainer.appendChild(item);
            });
        }

        // Evidence/History logs
        const evidenceContainer = document.getElementById('dossier-evidence');
        evidenceContainer.innerHTML = '';
        s.history.forEach(h => {
            const item = document.createElement('div');
            item.className = 'evidence-item';
            item.innerHTML = `
                <div class="date">${h.date}</div>
                <div>${h.event}</div>
            `;
            evidenceContainer.appendChild(item);
        });
    },

    bindEvents() {
        // Suspect Search
        const searchInput = document.getElementById('suspect-search');
        searchInput.addEventListener('input', (e) => {
            this.renderSuspectsList(e.target.value);
        });

        // Simulation toggler
        const btnToggleSim = document.getElementById('btn-toggle-sim');
        btnToggleSim.addEventListener('click', () => {
            this.isSimulationRunning = !this.isSimulationRunning;
            if (this.isSimulationRunning) {
                btnToggleSim.innerHTML = `<i class="fa-solid fa-pause"></i>`;
                this.startFeedSimulation();
                document.querySelector('.simulation-indicator').className = 'simulation-indicator green';
            } else {
                btnToggleSim.innerHTML = `<i class="fa-solid fa-play"></i>`;
                clearInterval(this.simulationIntervalId);
                document.querySelector('.simulation-indicator').className = 'simulation-indicator';
            }
        });

        // Clear feed logs
        document.getElementById('btn-clear-feed').addEventListener('click', () => {
            document.getElementById('live-feed-logs').innerHTML = `<div style="color:#5e6f80; font-size:10px; text-align:center; padding: 20px;">Terminal logs cleared. Resuming scan stream...</div>`;
        });

        // Graph reset button
        document.getElementById('btn-reset-graph').addEventListener('click', () => {
            window.SentinelGraph.reset();
        });

        // Stylometry runner
        document.getElementById('btn-run-stylometry').addEventListener('click', () => {
            this.runStylometryAnalysis();
        });

        // Stylometry mock sample injector
        document.getElementById('btn-load-mock-stylometry').addEventListener('click', () => {
            const samples = window.SentinelCorrelation.MOCK_SAMPLES;
            // Cycle samples
            const keys = Object.keys(samples);
            const randomKey = keys[Math.floor(Math.random() * keys.length)];
            const chosen = samples[randomKey];
            
            document.getElementById('stylometry-sample-a').value = chosen.a;
            document.getElementById('stylometry-sample-b').value = chosen.b;
            
            // auto-trigger correlation
            this.runStylometryAnalysis();
        });

        // Modal triggers
        document.getElementById('btn-generate-report').addEventListener('click', () => {
            this.compileReport();
        });

        const closeModal = () => {
            document.getElementById('report-modal').classList.remove('active');
        };

        document.getElementById('btn-close-modal').addEventListener('click', closeModal);
        document.getElementById('btn-close-modal-bottom').addEventListener('click', closeModal);

        document.getElementById('btn-print-report').addEventListener('click', () => {
            window.print();
        });
    },

    // Stylometry view calculations
    runStylometryAnalysis() {
        const textA = document.getElementById('stylometry-sample-a').value;
        const textB = document.getElementById('stylometry-sample-b').value;
        
        const results = window.SentinelCorrelation.analyze(textA, textB);
        
        document.getElementById('res-lexical').textContent = results.lexical;
        document.getElementById('res-emoji').textContent = results.emoji;
        document.getElementById('res-metadata').textContent = results.syntax;
        document.getElementById('res-overall').textContent = results.overall;
        
        const verdictBox = document.getElementById('stylometry-verdict');
        verdictBox.innerHTML = results.verdict;

        // Shift verdict class based on scores
        const container = document.getElementById('stylometry-results');
        container.style.display = 'block';

        const overallMetric = document.querySelector('.result-metric.highlight .val');
        if (results.overallVal >= 80) {
            overallMetric.style.color = '#ff3b30';
            container.style.borderColor = '#ff3b30';
        } else if (results.overallVal >= 50) {
            overallMetric.style.color = '#ff9f0a';
            container.style.borderColor = '#ff9f0a';
        } else {
            overallMetric.style.color = '#00f0ff';
            container.style.borderColor = 'rgba(0, 240, 255, 0.4)';
        }
    },

    // Highlights drug trafficking, operations, or payment keywords in terminal texts
    formatMessage(text) {
        let formatted = text;
        
        // Loop and wrap keywords
        const keys = window.SentinelData.KEYWORDS;
        const allKeywords = [...keys.narcotics, ...keys.operations, ...keys.payments];
        
        allKeywords.forEach(kw => {
            const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
            formatted = formatted.replace(regex, `<span class="keyword-highlight">$1</span>`);
        });

        // Highlight common drug emojis
        const emojiList = ['🍁', '💊', '❄️', '💎', '💉', '📦', '✈️', '💨'];
        emojiList.forEach(emoji => {
            const regex = new RegExp(`(${emoji})`, 'g');
            formatted = formatted.replace(regex, `<span class="keyword-highlight">$1</span>`);
        });

        return formatted;
    },

    startFeedSimulation() {
        if (this.simulationIntervalId) {
            clearInterval(this.simulationIntervalId);
        }

        const runCycle = () => {
            const feedContainer = document.getElementById('live-feed-logs');
            const messages = window.SentinelData.MOCK_MESSAGES;
            let currentMsg;

            if (this.messageIndex < messages.length) {
                // Play out predefined logs first
                currentMsg = messages[this.messageIndex];
                this.messageIndex++;
            } else {
                // Generate a randomized live traffic logs
                currentMsg = this.generateRandomLog();
            }

            // Create DOM Log element
            const logEl = document.createElement('div');
            
            let platformClass = 'tg-log';
            if (currentMsg.platform === 'WhatsApp') platformClass = 'wa-log';
            else if (currentMsg.platform === 'Instagram') platformClass = 'ig-log';

            logEl.className = `log-message ${platformClass}`;
            
            let scoreClass = 'medium';
            if (currentMsg.threatScore >= 90) scoreClass = 'critical';
            else if (currentMsg.threatScore >= 75) scoreClass = 'high';

            const cleanContent = this.formatMessage(currentMsg.content);

            logEl.innerHTML = `
                <div class="log-header">
                    <span class="log-sender ${platformClass}">${currentMsg.sender} &bull; [${currentMsg.platform.toUpperCase()}]</span>
                    <span>${currentMsg.timestamp}</span>
                </div>
                <div class="log-body">${cleanContent}</div>
                <div class="log-footer">
                    <span>Target ID Reference: <strong style="color:#8e9fae">${currentMsg.targetSuspectId || 'UNLINKED'}</strong></span>
                    <span class="alert-score ${scoreClass}">Threat score: ${currentMsg.threatScore}/100</span>
                </div>
            `;

            // Append and scroll to bottom
            feedContainer.appendChild(logEl);
            feedContainer.scrollTop = feedContainer.scrollHeight;

            // Cap the feed at 40 elements to prevent excessive DOM memory bloat
            if (feedContainer.children.length > 40) {
                feedContainer.removeChild(feedContainer.firstChild);
            }

            // Increment chart statistics dynamically
            window.SentinelCharts.incrementTrafficData();
        };

        this.simulationIntervalId = setInterval(runCycle, this.simulationSpeed);
        // run immediately once
        runCycle();
    },

    generateRandomLog() {
        const suspects = window.SentinelData.MOCK_SUSPECTS;
        const s = suspects[Math.floor(Math.random() * suspects.length)];
        
        // Random Platform selection
        const platforms = ['Telegram', 'WhatsApp', 'Instagram'];
        const platform = platforms[Math.floor(Math.random() * platforms.length)];
        
        let sender = '';
        if (platform === 'Telegram') sender = s.platforms.telegram?.username || '@anonymous_user';
        else if (platform === 'Instagram') sender = s.platforms.instagram?.username || 'anonymous_ig';
        else sender = s.platforms.whatsapp?.number || '+1 (555) 0000';

        // Select keyword elements
        const keys = window.SentinelData.KEYWORDS;
        const narcotic = keys.narcotics[Math.floor(Math.random() * keys.narcotics.length)];
        const op = keys.operations[Math.floor(Math.random() * keys.operations.length)];
        const pay = keys.payments[Math.floor(Math.random() * keys.payments.length)];

        // Generate templates
        const templates = [
            `restocked on fresh ${narcotic}. contact for ${op} details. accepting ${pay} transfers only.`,
            `Special deal on bulk ${narcotic}. Ready for secure ${op} in Brooklyn area. Payment in ${pay}.`,
            `new catalog listed. premium imports of ${narcotic} available now. check out ${op} guidelines. wallet: bc1q${Math.random().toString(36).substring(2, 12)}...`,
            `Confirm receipt of ${pay} transaction. dispatching courier for drop-off coordinates. packaging ${narcotic} now.`
        ];

        const content = templates[Math.floor(Math.random() * templates.length)];
        const now = new Date();
        const timestamp = now.toTimeString().split(' ')[0];

        // Random threat score
        const score = Math.floor(65 + Math.random() * 32);

        return {
            id: 'msg_rand_' + Math.random().toString(36).substring(2, 7),
            platform,
            sender,
            timestamp,
            content,
            threatScore: score,
            targetSuspectId: s.id
        };
    },

    // Compiles dossier data into printable case document
    compileReport() {
        const s = window.SentinelData.MOCK_SUSPECTS.find(x => x.id === this.activeSuspectId);
        if (!s) return;

        const reportArea = document.getElementById('printable-report-area');
        const now = new Date().toUTCString();

        // Compile HTML layout for print
        let walletsHtml = '';
        s.cryptoWallets.forEach(w => {
            walletsHtml += `<tr><td><strong>${w.asset} Wallet</strong></td><td>${w.address}</td><td>${w.balance}</td></tr>`;
        });
        if (!walletsHtml) walletsHtml = '<tr><td colspan="3" style="text-align:center;color:#666">No cryptocurrency wallets discovered.</td></tr>';

        let evidenceHtml = '';
        s.history.forEach(h => {
            evidenceHtml += `<tr><td style="width:20%;white-space:nowrap">${h.date}</td><td>${h.event}</td></tr>`;
        });

        reportArea.innerHTML = `
            <div class="report-document">
                <div class="report-doc-header">
                    <h2>CONSOLIDATED CRIMINAL INTELLIGENCE DOSSIER</h2>
                    <p>Federal Investigation Bureau &bull; Anti-Narcotics Division &bull; Cyber Crime Unit</p>
                </div>

                <table class="report-meta-table">
                    <tr>
                        <td class="label">Case Reference ID</td>
                        <td class="mono">${s.id}</td>
                        <td class="label">Date Compiled</td>
                        <td>${now}</td>
                    </tr>
                    <tr>
                        <td class="label">Subject Codename</td>
                        <td><strong>${s.codename}</strong></td>
                        <td class="label">Subject Real Name</td>
                        <td>${s.realName}</td>
                    </tr>
                    <tr>
                        <td class="label">Primary Location</td>
                        <td>${s.location}</td>
                        <td class="label">Risk Index Level</td>
                        <td><strong>${s.threatLevel} (${s.riskScore}/100)</strong></td>
                    </tr>
                    <tr>
                        <td class="label">Device IP Address</td>
                        <td class="mono">${s.ipAddress}</td>
                        <td class="label">Device Fingerprint</td>
                        <td>${s.deviceFingerprint}</td>
                    </tr>
                </table>

                <div class="report-section-title">Correlated Social Platforms & Handles</div>
                <ul class="report-dossier-list">
                    <li><strong>Telegram Handler:</strong> ${s.platforms.telegram?.username || 'N/A'} (Channel: "${s.platforms.telegram?.channel || 'N/A'}")</li>
                    <li><strong>Instagram Profile:</strong> ${s.platforms.instagram?.username || 'N/A'} (Bio: "${s.platforms.instagram?.bio || 'N/A'}")</li>
                    <li><strong>WhatsApp contact:</strong> ${s.platforms.whatsapp?.number || 'N/A'} (Group: "${s.platforms.whatsapp?.group || 'N/A'}")</li>
                </ul>

                <div class="report-section-title">Linked Payment Ecosystems</div>
                <table class="report-table">
                    <thead>
                        <tr>
                            <th style="width:20%">Asset Type</th>
                            <th>Public Address</th>
                            <th style="width:25%">Estimated Balance</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${walletsHtml}
                    </tbody>
                </table>

                <div class="report-section-title">Timeline of Evidentiary Milestones</div>
                <table class="report-table">
                    <thead>
                        <tr>
                            <th>Discovery Date</th>
                            <th>Correlated Intelligence Activity Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${evidenceHtml}
                    </tbody>
                </table>

                <div class="report-section-title">Case Narrative & Modus Operandi</div>
                <p style="font-size:12px; margin-bottom: 20px;">
                    ${s.notes}
                </p>

                <div class="report-section-title">Case Authentication & Approvals</div>
                <div class="report-signature-block">
                    <div class="signature-line">
                        Lead Intelligence Analyst
                        <div style="font-weight:normal;font-size:9px;margin-top:15px">Signature / Date</div>
                    </div>
                    <div class="signature-line">
                        Cyber Operations Director
                        <div style="font-weight:normal;font-size:9px;margin-top:15px">Signature / Date</div>
                    </div>
                </div>
            </div>
        `;

        // Open modal
        document.getElementById('report-modal').classList.add('active');
    }
};

// Start application when DOM loads
window.addEventListener('DOMContentLoaded', () => {
    window.SentinelApp.init();
});
