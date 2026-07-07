/**
 * Sentinel Intelligence Dashboard - Mock Database
 * Exposed globally on window.SentinelData to support direct browser execution (file://)
 */

window.SentinelData = {
    KEYWORDS: {
        narcotics: ['coke', 'snow', 'candy', 'pills', 'meth', 'crystal', 'ice', 'weed', 'bud', 'thca', 'kush', 'shrooms', 'lean', 'syrup', 'oxy', 'perc', 'fentanyl', 'heroin', 'mdma', 'ecstasy', 'acid', 'lsd'],
        operations: ['vendor', 'drop', 'delivery', 'shipping', 'postal', 'stealth', 'menu', 'stock', 'batch', 'bulk', 'wholesale', 'meetup', 'runner', 'escrow'],
        payments: ['btc', 'bitcoin', 'usdt', 'xmr', 'monero', 'crypto', 'wallet', 'cashapp', 'venmo', 'giftcard', 'payment']
    },

    MOCK_SUSPECTS: [
        {
            id: 'SUS-001',
            codename: 'Apex_Distro',
            realName: 'Marcus Vance',
            status: 'Active',
            threatLevel: 'Critical',
            riskScore: 92,
            primaryPlatform: 'Telegram',
            platforms: {
                telegram: { username: '@apex_distro', phone: '+1 (555) 0182', status: 'Active', channel: 'Apex Elite NYC' },
                instagram: { username: 'apex.supply.nyc', followers: '12.4K', status: 'Active', bio: 'Lifestyle & gear. DM for inquiries. 📦✈️' },
                whatsapp: { number: '+1 (555) 0182', status: 'Active', group: 'Metro Distribution Node 3' }
            },
            cryptoWallets: [
                { asset: 'BTC', address: 'bc1qxy2kg3utxyzabcdef1234567890qwertyu', balance: '1.42 BTC' },
                { asset: 'USDT', address: '0x71C56Xyz90abCDEf1234567890abcdef12345678', balance: '12,500 USDT' }
            ],
            keywordsMatched: ['kush', 'bulk', 'usdt', 'vendor', 'drop', 'stealth', 'candy'],
            location: 'Brooklyn, New York',
            ipAddress: '198.51.100.42',
            deviceFingerprint: 'iPhone 14 Pro, iOS 16.5, Safari Mobile',
            notes: 'Identified as a regional supplier. Utilizes Instagram for promotional marketing (hiding drugs in apparel photos) and redirects clients to Telegram for secure transactions. WhatsApp number is tied to the same burner SIM card used for Telegram registration.',
            history: [
                { date: '2026-06-28', event: 'Instagram post containing stealth shipping packages matching Telegram channel drop layout.' },
                { date: '2026-07-02', event: 'BTC wallet address matching transaction pattern on Telegram channel was posted to WhatsApp distributor group.' },
                { date: '2026-07-05', event: 'EXIF metadata from Instagram image exposed geolocation coordinates within Brooklyn industrial park.' }
            ]
        },
        {
            id: 'SUS-002',
            codename: 'Frosty_NYC',
            realName: 'Elena Rostova',
            status: 'Active',
            threatLevel: 'High',
            riskScore: 78,
            primaryPlatform: 'Telegram',
            platforms: {
                telegram: { username: '@frosty_nyc', phone: '+1 (555) 0144', status: 'Active', channel: 'Ice Kingdom NYC' },
                instagram: { username: 'frosty_looks_ny', followers: '3.1K', status: 'Suspended', bio: 'Alternative Fashion & Ice Jewelry. ❄️💎' },
                whatsapp: { number: '+1 (555) 0199', status: 'Inactive', group: 'N/A' }
            },
            cryptoWallets: [
                { asset: 'XMR', address: '44AFFq5kSiGb5XYZabc1237890qwertyuiopasdfghjklmnbvcxz1234567890', balance: '85.4 XMR' }
            ],
            keywordsMatched: ['snow', 'ice', 'pills', 'crystal', 'btc', 'xmr', 'drop'],
            location: 'Queens, New York',
            ipAddress: '198.51.100.89',
            deviceFingerprint: 'Samsung Galaxy S22, Android 13, Chrome Mobile',
            notes: 'Specializes in synthetic stimulants. Runs a closed Telegram group with over 400 members. Linked to Instagram account through stylometry correlation (identical capitalization styles, specific emoji clusters "❄️💎" used in both bio and channel headers).',
            history: [
                { date: '2026-06-25', event: 'Instagram account flagged for drug slang references.' },
                { date: '2026-07-01', event: 'Cross-platform stylometry engine marked a 94% similarity score with Telegram account @frosty_nyc.' },
                { date: '2026-07-04', event: 'New Monero wallet observed in Telegram channel pinned messages.' }
            ]
        },
        {
            id: 'SUS-003',
            codename: 'CandyMan_Pharm',
            realName: 'Unknown',
            status: 'Under Investigation',
            threatLevel: 'High',
            riskScore: 84,
            primaryPlatform: 'Instagram',
            platforms: {
                telegram: { username: '@candyman_pharm_bot', phone: 'Unknown', status: 'Active', channel: 'CandyMan Automated Shop' },
                instagram: { username: 'candyman_pharm', followers: '8.7K', status: 'Active', bio: 'Vitamins & Health supplements. DM for premium catalog. 💊💉' },
                whatsapp: { number: '+44 7700 900077', status: 'Active', group: 'UK-US Direct Import' }
            },
            cryptoWallets: [
                { asset: 'BTC', address: 'bc1q78xyz9abc1234567890qwertyuabcdefghijklmn', balance: '0.98 BTC' }
            ],
            keywordsMatched: ['pills', 'oxy', 'perc', 'fentanyl', 'syrup', 'shipping', 'escrow'],
            location: 'London, UK (VPN exit in Miami, FL)',
            ipAddress: '203.0.113.111',
            deviceFingerprint: 'Windows PC, Windows 11, Tor Browser',
            notes: 'Distributes counterfeit pharmaceutical pills. Instagram page operates as front with high-quality stock images. Directs users to automated Telegram sales bots or WhatsApp business numbers. IP analysis reveals extensive Tor usage with occasional leakage of a UK residential IP.',
            history: [
                { date: '2026-06-20', event: 'Initial detection of pharmaceutical pill sales on Instagram under #healthsupplements tag.' },
                { date: '2026-06-30', event: 'Linked to UK WhatsApp business phone after automated test purchase.' },
                { date: '2026-07-06', event: 'Discovered Telegram sales bot (@candyman_pharm_bot) shares identical crypto transaction log.' }
            ]
        },
        {
            id: 'SUS-004',
            codename: 'Vapor_Drop',
            realName: 'Tyler Vance',
            status: 'Active',
            threatLevel: 'Medium',
            riskScore: 61,
            primaryPlatform: 'WhatsApp',
            platforms: {
                telegram: { username: '@vapor_drop_nyc', phone: '+1 (555) 0121', status: 'Active', channel: 'Vapor Drops NYC' },
                instagram: { username: 'vapor_drops', followers: '920', status: 'Active', bio: 'Custom vapes & vape juices. 💨' },
                whatsapp: { number: '+1 (555) 0121', status: 'Active', group: 'Metro Distribution Node 3' }
            },
            cryptoWallets: [],
            keywordsMatched: ['lean', 'syrup', 'kush', 'drop', 'cashapp', 'venmo'],
            location: 'Staten Island, New York',
            ipAddress: '198.51.100.155',
            deviceFingerprint: 'Google Pixel 7, Android 13, Firefox Focus',
            notes: 'Likely a local runner or sub-dealer associated with @apex_distro (Marcus Vance). Shares identical WhatsApp group memberships and device geolocation points during transit hours.',
            history: [
                { date: '2026-06-15', event: 'Added to monitored targets list after correlation with Marcus Vance\'s phone records.' },
                { date: '2026-07-03', event: 'Observed coordinating drop-off locations inside a private WhatsApp distribution group.' }
            ]
        }
    ],

    MOCK_MESSAGES: [
        {
            id: 'msg_001',
            platform: 'Telegram',
            sender: '@apex_distro',
            channel: 'Apex Elite NYC',
            timestamp: '13:02:15',
            content: 'New menu is officially live! Fresh Cali imports in stock. Kush, shrooms, and candy edibles ready for drop off today. PM for rates. Stealth shipping worldwide available.',
            flaggedKeywords: ['kush', 'shrooms', 'candy', 'drop', 'stealth', 'shipping'],
            threatScore: 85,
            targetSuspectId: 'SUS-001'
        },
        {
            id: 'msg_002',
            platform: 'Instagram',
            sender: 'apex.supply.nyc',
            channel: 'Post Comments',
            timestamp: '13:03:00',
            content: 'Hit the bio link. Select items back in stock. DM @apex_distro on Telegram for the catalog. We don\'t take orders here. 📦✈️ #clothing #streetwear #caps',
            flaggedKeywords: ['shipping', 'vendor'],
            threatScore: 45,
            targetSuspectId: 'SUS-001'
        },
        {
            id: 'msg_003',
            platform: 'WhatsApp',
            sender: '+1 (555) 0182',
            channel: 'Metro Distribution Node 3',
            timestamp: '13:04:10',
            content: 'Runner is heading out. Send payments to BTC wallet bc1qxy2kg3utxyzabcdef1234567890qwertyu or USDT 0x71C56Xyz90abCDEf1234567890abcdef12345678. Confirm when sent.',
            flaggedKeywords: ['btc', 'usdt', 'wallet', 'payment'],
            threatScore: 90,
            targetSuspectId: 'SUS-001'
        },
        {
            id: 'msg_004',
            platform: 'Telegram',
            sender: '@frosty_nyc',
            channel: 'Ice Kingdom NYC',
            timestamp: '13:05:02',
            content: 'Pure snow restocked. Best purity in NYC. Tap for details. Payments only in Monero (XMR) for privacy. Wallet: 44AFFq5kSiGb5XYZabc123... ❄️💎',
            flaggedKeywords: ['snow', 'xmr', 'wallet'],
            threatScore: 88,
            targetSuspectId: 'SUS-002'
        },
        {
            id: 'msg_005',
            platform: 'Instagram',
            sender: 'candyman_pharm',
            channel: 'Post Caption',
            timestamp: '13:06:12',
            content: 'Need relief? Premium supplements and pills. Fast delivery, discrete packing. Contact Telegram @candyman_pharm_bot or WhatsApp at +44 7700 900077. 💊💉',
            flaggedKeywords: ['pills', 'delivery'],
            threatScore: 75,
            targetSuspectId: 'SUS-003'
        },
        {
            id: 'msg_006',
            platform: 'Telegram',
            sender: '@vapor_drop_nyc',
            channel: 'Vapor Drops NYC',
            timestamp: '13:07:30',
            content: 'Vapor and syrups restocked. CashApp or Venmo. Drop-offs in Staten Island area between 4 PM and 8 PM. Hit me up directly.',
            flaggedKeywords: ['syrup', 'cashapp', 'venmo', 'drop'],
            threatScore: 65,
            targetSuspectId: 'SUS-004'
        },
        {
            id: 'msg_007',
            platform: 'Telegram',
            sender: '@candyman_pharm_bot',
            channel: 'Automated Chatbot',
            timestamp: '13:08:05',
            content: 'Select option: [1] Oxycodone (30mg) [2] Percocet [3] Fentanyl test kits. Standard shipping is 24hrs with tracking code. Enter crypto address.',
            flaggedKeywords: ['oxy', 'perc', 'fentanyl', 'shipping', 'crypto'],
            threatScore: 95,
            targetSuspectId: 'SUS-003'
        }
    ],

    MOCK_NETWORK_GRAPH: {
        nodes: [
            { id: 'SUS-001', label: '@apex_distro', group: 'suspect', status: 'Active', val: 25, title: 'Marcus Vance (Critical Risk: 92)' },
            { id: 'SUS-002', label: '@frosty_nyc', group: 'suspect', status: 'Active', val: 20, title: 'Elena Rostova (High Risk: 78)' },
            { id: 'SUS-003', label: 'candyman_pharm', group: 'suspect', status: 'Active', val: 22, title: 'CandyMan Pharm (High Risk: 84)' },
            { id: 'SUS-004', label: '@vapor_drop_nyc', group: 'suspect', status: 'Active', val: 15, title: 'Tyler Vance (Medium Risk: 61)' },
            
            // Crypto wallets
            { id: 'W-001', label: 'BTC (Apex)', group: 'crypto', val: 12, title: 'BTC Wallet: bc1qxy2kg...' },
            { id: 'W-002', label: 'USDT (Apex)', group: 'crypto', val: 12, title: 'USDT Wallet: 0x71C56X...' },
            { id: 'W-003', label: 'XMR (Frosty)', group: 'crypto', val: 12, title: 'XMR Wallet: 44AFFq5...' },
            { id: 'W-004', label: 'BTC (Candy)', group: 'crypto', val: 12, title: 'BTC Wallet: bc1q78xyz...' },
            
            // Front channels
            { id: 'CH-001', label: 'apex.supply.nyc (IG)', group: 'front', val: 10, title: 'Instagram Page' },
            { id: 'CH-002', label: 'candyman_pharm (IG)', group: 'front', val: 10, title: 'Instagram Page' },
            { id: 'CH-003', label: 'frosty_looks_ny (IG)', group: 'front', val: 10, title: 'Instagram Page' }
        ],
        edges: [
            { from: 'SUS-001', to: 'SUS-004', label: 'Sub-dealer/Runner', type: 'family' },
            { from: 'SUS-001', to: 'SUS-002', label: 'Co-conspirator (NYC)', type: 'collaboration' },
            { from: 'SUS-001', to: 'W-001', label: 'Receives payments', type: 'financial' },
            { from: 'SUS-001', to: 'W-002', label: 'Receives payments', type: 'financial' },
            { from: 'SUS-002', to: 'W-003', label: 'Receives payments', type: 'financial' },
            { from: 'SUS-003', to: 'W-004', label: 'Receives payments', type: 'financial' },
            { from: 'SUS-001', to: 'CH-001', label: 'Admin/Owner', type: 'ownership' },
            { from: 'SUS-003', to: 'CH-002', label: 'Admin/Owner', type: 'ownership' },
            { from: 'SUS-002', to: 'CH-003', label: 'Admin/Owner', type: 'ownership' },
            { from: 'SUS-004', to: 'W-001', label: 'Associated transactions', type: 'financial' }
        ]
    }
};
