/**
 * Sentinel Cross-Platform Stylometry Correlation Engine
 * Exposed globally on window.SentinelCorrelation
 */

window.SentinelCorrelation = {
    // Helper to extract emojis from text
    extractEmojis(text) {
        const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1F900}-\u{1F9FF}\u{1F100}-\u{1F1FF}\u{1F500}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2B50}\u{2B06}]/gu;
        return text.match(emojiRegex) || [];
    },

    // Helper to tokenize text into clean words
    tokenize(text) {
        return text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 2); // Exclude very short words
    },

    // Compute Jaccard Similarity between two arrays/sets
    jaccardSimilarity(setA, setB) {
        if (setA.length === 0 && setB.length === 0) return 1.0;
        if (setA.length === 0 || setB.length === 0) return 0.0;
        
        const uSetA = new Set(setA);
        const uSetB = new Set(setB);
        
        const intersection = new Set([...uSetA].filter(x => uSetB.has(x)));
        const union = new Set([...uSetA, ...uSetB]);
        
        return intersection.size / union.size;
    },

    // Analyze two text blocks for stylometry overlap
    analyze(textA, textB) {
        if (!textA.trim() || !textB.trim()) {
            return {
                lexical: 0,
                emoji: 0,
                syntax: 0,
                overall: 0,
                verdict: 'Insufficient data. Please enter text samples in both inputs.'
            };
        }

        // 1. Lexical Similarity (Jaccard on words)
        const tokensA = this.tokenize(textA);
        const tokensB = this.tokenize(textB);
        const lexicalScore = this.jaccardSimilarity(tokensA, tokensB);

        // 2. Emoji Similarity (Jaccard on emojis)
        const emojisA = this.extractEmojis(textA);
        const emojisB = this.extractEmojis(textB);
        const emojiScore = this.jaccardSimilarity(emojisA, emojisB);

        // 3. Syntactic Style Similarity (Capitalization ratio, sentence endings, punctuation density)
        const capsRatioA = (textA.match(/[A-Z]/g) || []).length / (textA.length || 1);
        const capsRatioB = (textB.match(/[A-Z]/g) || []).length / (textB.length || 1);
        const capsDiff = Math.abs(capsRatioA - capsRatioB);
        const syntaxCapsScore = Math.max(0, 1 - capsDiff * 3); // penalize difference

        const exclamationsA = (textA.match(/!/g) || []).length / (textA.length || 1);
        const exclamationsB = (textB.match(/!/g) || []).length / (textB.length || 1);
        const exclamationsDiff = Math.abs(exclamationsA - exclamationsB);
        const syntaxExclScore = Math.max(0, 1 - exclamationsDiff * 10);

        const syntaxScore = (syntaxCapsScore * 0.6) + (syntaxExclScore * 0.4);

        // 4. Crypto Address & Metadata overrides
        let walletBonus = 0;
        const btcRegex = /\b(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,39}\b/g;
        const ethRegex = /\b0x[a-fA-F0-9]{40}\b/g;
        
        const walletsA = [...(textA.match(btcRegex) || []), ...(textA.match(ethRegex) || [])];
        const walletsB = [...(textB.match(btcRegex) || []), ...(textB.match(ethRegex) || [])];
        
        const sharedWallets = walletsA.filter(w => walletsB.includes(w));
        if (sharedWallets.length > 0) {
            walletBonus = 0.3; // Hard correlation link discovered!
        }

        // 5. Overall Weighted Score
        // If there are emojis, use full weighting. If no emojis, re-distribute weighting
        let overall = 0;
        if (emojisA.length > 0 || emojisB.length > 0) {
            overall = (lexicalScore * 0.4) + (emojiScore * 0.3) + (syntaxScore * 0.3) + walletBonus;
        } else {
            overall = (lexicalScore * 0.6) + (syntaxScore * 0.4) + walletBonus;
        }

        // Cap overall at 1.0 (100%)
        overall = Math.min(1.0, overall);

        // Convert to percentages
        const pLexical = Math.round(lexicalScore * 100);
        const pEmoji = Math.round(emojiScore * 100);
        const pSyntax = Math.round(syntaxScore * 100);
        const pOverall = Math.round(overall * 100);

        // Verdict compilation
        let verdict = '';
        if (pOverall >= 80) {
            verdict = `<strong>CRITICAL CORRELATION:</strong> There is an extremely high probability (${pOverall}%) that these samples were authored by the same entity. ` +
                      (sharedWallets.length > 0 ? `A matching cryptocurrency wallet (${sharedWallets[0]}) was detected in both samples, confirming financial alignment. ` : '') +
                      `Vocabulary choices and punctuation syntax exhibit highly correlated behaviors.`;
        } else if (pOverall >= 50) {
            verdict = `<strong>SUSPICIOUS ALIGNMENT:</strong> Moderate probability (${pOverall}%) of matching authorship. Key vocabulary overlaps and typing behaviors correlate. Further validation of active IP routing or location EXIF logs is recommended.`;
        } else {
            verdict = `<strong>LOW CORRELATION:</strong> Probability is low (${pOverall}%). Lexical styling and emoji metrics indicate distinct profiles, though operational co-conspiracy cannot be fully ruled out.`;
        }

        return {
            lexical: pLexical + '%',
            emoji: pEmoji + '%',
            syntax: pSyntax + '%',
            overall: pOverall + '%',
            overallVal: pOverall,
            verdict: verdict
        };
    },

    // Mock samples for easy student demonstration
    MOCK_SAMPLES: {
        apex: {
            a: 'Apex Elite nyc channel updates: fresh load of cali buds, thca extracts, candy menus. payouts to btc bc1qxy2kg3utxyzabcdef1234567890qwertyu or usdt. discrete pack. 📦✈️🍁',
            b: 'New hoodies dropping on our store. matching caps in stock too. DM us at our TG account @apex_distro for premium custom catalog access. no sales on IG. 📦✈️🍁'
        },
        frosty: {
            a: 'Pure snow restocked. Best purity in NYC. Tap for details. Payments only in Monero (XMR) for privacy. Wallet: 44AFFq5kSiGb5XYZabc123... ❄️💎',
            b: '❄️💎 frosty jewelry and fashion sets coming this autumn. check out bios for telegram connections. ❄️💎'
        },
        candyman: {
            a: 'Automated Pharmacy Menu. Oxycodone (30mg) / Percocet in stock. Shipping from UK/US hubs. Payments: cashapp/venmo. DM @candyman_pharm_bot. 💊💉',
            b: 'Special imports of vitamins and healthcare supplements. fast delivery and discrete envelopes. WhatsApp support: +44 7700 900077. DM for catalogue. 💊💉'
        }
    }
};
