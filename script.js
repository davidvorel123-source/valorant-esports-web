/* =========================================================
   VINFO Esports — site script (v89)
   ---------------------------------------------------------
   HOW TO UPDATE THE SITE
   1) New match / result -> add ONE object at the top of MATCHES:
      - Upcoming match:
        { date: '2026-12-14', time: '19:00', event: 'Valorant Premier', opponent: 'TBD', upcoming: true },
      - Finished match:
        { date: '2026-12-14', event: 'Valorant Premier', opponent: 'Team X', score: '13:9', result: 'W', note: 'Map: Ascent' },
      Hero strip, featured card, live bar, results list & W-L record
      all update automatically from this single array.
   2) News -> add an entry at the top of NEWS.
   ========================================================= */

try { localStorage.removeItem('vinfo_lang'); localStorage.removeItem('gcz_lang'); } catch (e) {}

const LINKS = {
    kick: 'https://kick.com/vinfodejwrix',
    discord: 'https://discord.gg/9kUvFVUeXs'
};

// Newest first. Enter match times in Czech time (Europe/Prague), summer and winter.
const MATCHES = [
    { date: "2026-12-21", event: "Wolvesden Invitational", opponent: "Zyne AC", score: "15:17", result: "L", note: "Overtime Thriller • vs Seed #1" },
    { date: "2026-12-21", event: "Wolvesden Invitational", opponent: "UMECYB", score: "13:2", result: "W", note: "Opening Round • Seed #4 vs #5" },
    { date: "2026-12-10", event: "Playoffs • Round 1 (BO3)", opponent: "VIGIL Esports", score: "1:2", result: "L", note: "7:13, 14:12 (OT), 7:13 • Seed #20 vs #45" },
    { date: "2026-11-23", event: "Wolvesden Invitational", opponent: "Ashborn", score: "13:11", result: "W", note: "vs Seed #2 • Qualified for Final Tournament" },
    { date: "2026-11-23", event: "Wolvesden Invitational", opponent: "Maślarze", score: "13:5", result: "W", note: "Opening Round" },
    { date: "2026-11-16", event: "Wolvesden Invitational", opponent: "FRG x TSE", score: "7:13", result: "L", note: "vs Seed #1" },
    { date: "2026-11-16", event: "Wolvesden Invitational", opponent: "BONDZIORNO", score: "13:3", result: "W", note: "Dominant 13:3 Victory" },
    { date: "2026-11-12", event: "VCT EMEA Kickoff (Q2)", opponent: "3tay", score: "0:2", result: "L", note: "Europe Qualifier 2 • Main Bracket Round 2 (BO3)" },
    { date: "2026-11-11", event: "VCT EMEA Kickoff (Q2)", opponent: "West Taiwan", score: "2:1", result: "W", note: "Europe Qualifier 2 • Main Bracket Round 1 (BO3) • Advanced to Round 2" },
    { date: "2026-11-07", event: "Premier • Sunset", opponent: "Opponent FF", score: "13:0", result: "W", note: "Walkover • Opponent Forfeit (Free Win)" },
    { date: "2026-11-07", event: "Premier • Sunset", opponent: "Ashborn", score: "13:8", result: "W", note: "7:5 Atk • 6:3 Def • Marcel (20/13/4) • bozzi (19/13/3) • MusX (17/13/11)" },
    { date: "2026-11-05", event: "VCT EMEA Kickoff", opponent: "Engines Stuttgart", score: "1:2", result: "L", note: "Europe Qualifier 1 • Round 1 (BO3)" },
    { date: "2026-10-31", event: "Premier • Corrode", opponent: "Nokar Esport", score: "7:13", result: "L", note: "4:5 Atk • 3:8 Def • SarrZ (15/15/3) • Dejwrix (15/15/1) • MusX (10/15/2)" },
    { date: "2026-10-31", event: "Premier • Corrode", opponent: "KronBars", score: "3:13", result: "L", note: "2:11 Atk • 1:2 Def • bozzi (11/15/4) • LEV Neon (11/13/4) • MusX (10/15/1)" },
    { date: "2026-10-24", event: "Premier • Bind", opponent: "LAST ECHO", score: "11:13", result: "L", note: "6:7 Atk • 5:6 Def • Top: SarrZ (25/17/6) • bozzi (17/19/6) • Dejwrix (17/19/5)" },
    { date: "2026-10-24", event: "Premier • Bind (OT)", opponent: "Bondziorno", score: "14:12", result: "W", note: "8:7 Atk • 6:5 Def • Top: SarrZ (29/16/3) • bozzi (21/17/6) • w1ck (21/13/7)" },
    { date: "2026-09-12", event: "Synergy Circuit (BO3)", opponent: "STRIIDE BLUE", score: "2:0", result: "W" },
    { date: "2026-09-11", event: "Synergy Circuit (BO3)", opponent: "Brim's Fanclub", score: "2:0", result: "W" },
    { date: "2026-09-05", event: "Premier", opponent: "SOP UNSEEN", score: "15:13", result: "W" },
    { date: "2026-09-05", event: "Premier", opponent: "ASHBORN", score: "13:7", result: "W" },
    { date: "2026-08-29", event: "Premier", opponent: "FERAJNA", score: "8:13", result: "L" },
    { date: "2026-08-29", event: "Premier", opponent: "POPUSK PRO", score: "13:1", result: "W" },
    { date: "2026-08-22", event: "Premier", opponent: "JustWWC", score: "13:10", result: "W" },
    { date: "2026-08-22", event: "Premier", opponent: "ZyntherаX", score: "7:13", result: "L" },
    { date: "2026-08-17", event: "Wolvesden", opponent: "Fl0wDomain", score: "2:13", result: "L" },
    { date: "2026-08-17", event: "Wolvesden", opponent: "Nyrexx", score: "14:12", result: "W" },
    { date: "2026-08-15", event: "Premier Playoffs", opponent: "чм винЕгрет", score: "9:13", result: "L" },
    { date: "2026-08-13", event: "VOLT Open", opponent: "N2xt valorant", score: "2:0", result: "W" },
    { date: "2026-08-12", event: "VOLT Open", opponent: "LOCKDOWN II", score: "13:8", result: "W" },
    { date: "2026-08-12", event: "VOLT Open", opponent: "LoneWolves", score: "14:12", result: "W" },
    { date: "2026-08-11", event: "VOLT Open", opponent: "TEAM HYDROGEN", score: "13:2", result: "W" },
    { date: "2026-08-11", event: "VOLT Open", opponent: "N2xt valorant", score: "8:13", result: "L" },
    { date: "2026-08-10", event: "VOLT Open", opponent: "FORZAT's party", score: "2:0", result: "W" },
    { date: "2026-08-08", event: "Premier", opponent: "Summer", score: "16:14", result: "W" },
    { date: "2026-08-08", event: "Premier", opponent: "Dark Wardens", score: "9:13", result: "L" },
    { date: "2026-07-25", event: "Premier", opponent: "piwiwilve", score: "13:7", result: "W" },
    { date: "2026-07-25", event: "Premier", opponent: "CIS LAST HOPE", score: "3:13", result: "L" },
    { date: "2026-07-20", event: "Wolvesden", opponent: "Burmalda", score: "6:13", result: "L" },
    { date: "2026-07-20", event: "Wolvesden", opponent: "Team Vitality", score: "13:9", result: "W" },
    { date: "2026-07-18", event: "Premier", opponent: "RÓWNI GOŚCIE", score: "13:4", result: "W" },
    { date: "2026-07-18", event: "Premier", opponent: "RANKED COMP", score: "4:13", result: "L" },
    { date: "2026-07-11", event: "Premier", opponent: "RVANI TYZ", score: "7:13", result: "L" },
    { date: "2026-07-11", event: "Premier", opponent: "BUMBA", score: "2:13", result: "L" },
    { date: "2026-07-04", event: "Premier", opponent: "We Love Goths", score: "13:9", result: "W" },
    { date: "2026-07-04", event: "Premier", opponent: "Team Nocturnals", score: "13:6", result: "W" },
    { date: "2026-06-25", event: "Wolvesden", opponent: "Team Scars", score: "2:13", result: "L" },
    { date: "2026-06-20", event: "Premier Playoff", opponent: "2ruchy3wybuchy", score: "15:16", result: "L" },
    { date: "2026-06-17", event: "Wolvesden", opponent: "Team glow", score: "11:13", result: "L" },
    { date: "2026-06-13", event: "Premier", opponent: "suai52", score: "13:8", result: "W" },
    { date: "2026-06-13", event: "Premier", opponent: "biele zaby", score: "8:13", result: "L" },
    { date: "2026-06-12", event: "Re ignite (BO3)", opponent: "VYRON E-Sport", score: "2:0", result: "W" },
    { date: "2026-06-09", event: "Re ignite (BO3)", opponent: "Foot Clan", score: "0:2", result: "L" },
    { date: "2026-06-08", event: "Re ignite (BO3)", opponent: "404 crimson", score: "2:0", result: "W" },
    { date: "2026-06-06", event: "Premier", opponent: "KronBars", score: "1:13", result: "L" },
    { date: "2026-06-06", event: "Premier", opponent: "FG Origins", score: "7:13", result: "L" },
    { date: "2026-05-30", event: "Premier", opponent: "Redhound", score: "13:8", result: "W" },
    { date: "2026-05-30", event: "Premier", opponent: "Blackout", score: "13:4", result: "W" },
    { date: "2026-05-23", event: "Premier", opponent: "SL1PPERS", score: "13:3", result: "W" },
    { date: "2026-05-23", event: "Premier", opponent: "FG School", score: "3:13", result: "L" },
    { date: "2026-05-20", event: "Wolvesden", opponent: "The Flow!", score: "9:13", result: "L" },
    { date: "2026-05-20", event: "Wolvesden", opponent: "SAINT MyriadS", score: "13:6", result: "W" }
];

const NEWS = [
    {
        date: "DECEMBER 21, 2026",
        title: "WOLVESDEN INVITATIONAL: 13-2 OVER UMECYB & 15-17 OT THRILLER VS ZYNE AC",
        content: "VINFO Esports opened tonight's Wolvesden Invitational with a dominant 13-2 victory over UMECYB before pushing #1 seed Zyne AC all the way to double overtime in an intense 15-17 battle. Huge fight from the squad — GGWP to both teams!",
        important: true
    },
    {
        date: "DECEMBER 10, 2026",
        title: "PLAYOFFS ROUND 1: HARD-FOUGHT 1-2 VS VIGIL ESPORTS",
        content: "A fierce three-map Playoffs BO3 against VIGIL Esports ends in a close 1-2 defeat. After dropping Map 1 (7-13), VINFO bounced back with a clutch 14-12 overtime win on Map 2 before falling 7-13 in the decider. GGWP to VIGIL Esports — back to the grind!",
        important: true
    },
    {
        date: "NOVEMBER 27, 2026",
        title: "WOLVESDEN FINAL TOURNAMENT: MAIN EVENT BATTLE TODAY AT 17:00 CET",
        content: "The championship stage is set! 🏆 VINFO Esports steps into the server tonight at 17:00 CET for the Wolvesden Final Tournament Main Event. Following our flawless qualification run, the boys are ready to bring the heat against the best in the bracket. Tune in live on Kick and rally behind the squad in Discord! 🔥⚔️🐺",
        important: true
    },
    {
        date: "NOVEMBER 23, 2026",
        title: "QUALIFIED FOR WOLVESDEN FINAL TOURNAMENT! 2-0 RUN INTO GRAND FINAL",
        content: "WE ARE IN THE MAIN EVENT! 🔥 VINFO Esports delivers an electrifying 2-0 sweep tonight in the Wolvesden Valorant Invitational, taking down Maślarze 13-5 and defeating #2 seed Ashborn 13-11! With qualification secured, the squad moves into the Grand Final playing for the top seed. Huge GGWP to the team! 🐺⚔️🚀",
        important: true
    },
    {
        date: "NOVEMBER 23, 2026",
        title: "MATCH DAY: COMPETING IN WOLVESDEN INVITATIONAL TONIGHT AT 19:00 CET",
        content: "Back in the tournament arena! 🐺 VINFO Esports is set to battle in tonight's Wolvesden Valorant Invitational starting at 19:00 CET. Catch Dejwrix and the squad live on stream and join Discord to support the herd! 🔥⚔️",
        important: true
    },
    {
        date: "NOVEMBER 21, 2026",
        title: "PREMIER MATCH DAY: DEFENDING #3 IN INVITE TONIGHT AT 19:00 CET",
        content: "Match day is here! 🚀 VINFO Esports enters the server tonight at 19:00 CET for official Valorant Premier action. Currently holding the #3 spot in the Invite Division, the squad is locked in for another high-stakes battle. Tune in live on Kick and join our Discord to support the herd! 🔥⚔️",
        important: true
    },
    {
        date: "NOVEMBER 16, 2026",
        title: "WOLVESDEN INVITATIONAL: 13-3 OVER BONDZIORNO & 7-13 VS FRG X TSE",
        content: "VINFO Esports put up a fierce fight in the Wolvesden Valorant Invitational! Opening the tournament with a crushing 13-3 stomp over BONDZIORNO, the squad advanced to face #1 seed FRG x TSE, bowing out 7-13 after intense rounds. Proud of the team's grit during our rebuild phase! 🐺🔥",
        important: true
    },
    {
        date: "NOVEMBER 16, 2026",
        title: "ROSTER REBUILD & TONIGHT: WOLVESDEN AT 19:00 CET",
        content: "Roster update: VINFO Esports enters a rebuild phase as we bid farewell to MusX, bozzi, spotnik, and kuriqs. We thank them for their dedication in VCT EMEA Kickoff and Premier! Dejwrix and Teikov remain the foundation as trials open for 3 new starters. Meanwhile, catch the squad in action tonight at 19:00 CET in Wolvesden! ⚔️🔥",
        important: true
    },
    {
        date: "NOVEMBER 11, 2026",
        title: "NEXT MATCH SET: VS 3TAY IN VCT EMEA KICKOFF Q2 ROUND 2",
        content: "Bracket update! Fresh off our 2-1 thriller against West Taiwan, VINFO Esports has drawn 3tay for Round 2 of the VCT EMEA Kickoff Europe Qualifier 2. The BO3 clash takes place tomorrow, November 12 at 19:00 CET. Tune in live on stream and rally behind the herd! ⚔️🔥",
        important: true
    },
    {
        date: "NOVEMBER 11, 2026",
        title: "VICTORY IN VCT EMEA KICKOFF Q2: 2-1 VS WEST TAIWAN!",
        content: "WHAT A CLUTCH SERIES! 🔥 VINFO Esports captures a massive 2-1 victory over West Taiwan in Round 1 of the VCT EMEA Kickoff Europe Qualifier 2! With ice in their veins and relentless executes, the boys advance to Main Bracket Round 2. Huge GGWP to West Taiwan! The European journey marches on! 🚀⚔️",
        important: true
    },
    {
        date: "NOVEMBER 8, 2026",
        title: "OFFICIAL: COMPETING IN VCT EMEA KICKOFF - EUROPE QUALIFIER 2",
        content: "The journey continues! 🚀 VINFO Esports has officially registered for the VCT EMEA Kickoff - Europe Qualifier 2, running from November 11 to November 15, 2026. After our dominant 2-0 sweep on Sunset and securing the #3 spot in Premier Invite, the boys are locked in to take on Europe's best. Keep an eye on Discord for live brackets and stream links! 🔥⚔️",
        important: true
    },
    {
        date: "NOVEMBER 7, 2026",
        title: "DOMINANT 2-0 IN PREMIER: CLIMBING TO #3 IN INVITE!",
        content: "What a match day on Sunset! VINFO Esports secures a clean 2-0 sweep with a commanding 13-8 victory over Ashborn followed by a 13-0 forfeit win. With these back-to-back victories, VINFO claims the #3 spot in the Premier standings! GGWP to the boys! 🚀🔥",
        important: true
    },
    {
        date: "NOVEMBER 7, 2026",
        title: "ROSTER UPDATE: TEIKOV RETURNS, WAIZ & SARRZ DEPART",
        content: "Following our VCT EMEA Kickoff qualifier run, VINFO Esports announces a roster update. We bid farewell to Waiz and SarrZ and thank them for their dedication and competitive drive. Making his return to the active starting lineup is Czech prodigy Teikov! Welcome back home. 🇨🇿⚡",
        important: true
    },
    {
        date: "NOVEMBER 5, 2026",
        title: "VCT EMEA QUALIFIER 1: 1-2 VS ENGINES STUTTGART",
        content: "A hard-fought 3-map thriller in Round 1 of the VCT EMEA Kickoff Qualifier 1 against Engines Stuttgart ends in a close 1-2 defeat. Proud of the squad's fight and resilience in their first official international tournament showing. GGWP to Engines Stuttgart — we will bounce back stronger! ⚔️🔥",
        important: true
    },
    {
        date: "OCTOBER 30, 2026",
        title: "COMPETING IN VCT EMEA KICKOFF QUALIFIER 1",
        content: "The journey begins! 🚀 VINFO Esports is officially competing in the VCT EMEA Kickoff - Europe Qualifier 1 from Nov 5 - Nov 8. Time to show what this roster can do on the big stage! 🔥",
        important: true
    },
    {
        date: "OCTOBER 30, 2026",
        title: "REBUILDING: LOOKING FOR HEAD COACH (LFC)",
        content: "VINFO Esports is recruiting a dedicated Coach (LFC) for our Invite East / International roster. Requirements: tactics, in-depth VOD reviews, fluent English, and team experience. DM Discord: xdlamborghini with your VLR profile & portfolio!",
        important: true
    },
    {
        date: "OCTOBER 28, 2026",
        title: "ROSTER LOCKED: EMEA QUALIFIERS SQUAD ANNOUNCED",
        content: "After a FULL MONTH of intense trials and grinding, our starting five is officially locked! Welcome 🎯 Dejwrix (Entry), 🏹 MusX (IGL), 🛡️ Waiz (Flex), 🎱 SarrZ (Controller/2nd caller), and 🎯 bozzi (2nd Duelist). Time to dominate the EMEA qualifiers! 😈⚔️",
        important: true
    },
    {
        date: "SEPTEMBER 21, 2026",
        title: "ROSTER REBUILD IN PROGRESS",
        content: "VINFO Esports is officially entering a rebuild phase. As we look towards the future of Valorant Premier, we are scouting for fresh Immortal+ talent to join our core roster. We thank our departing players for their dedication and wish them the best.",
        important: true
    },
    {
        date: "SEPTEMBER 5, 2026",
        title: "REBRAND, PREMIER #5 & BACK-TO-BACK WINS!",
        content: "A new era begins! We have officially rebranded to VINFO Esports. We're celebrating our new identity with back-to-back victories against SOP UNSEEN (15-13) and ASHBORN (13-7), bringing us to the 5th place in the Premier Invite division!",
        important: true
    },
    {
        date: "AUGUST 15, 2026",
        title: "PREMIER PLAYOFFS RUN CONCLUDES",
        content: "Our Premier season has come to an end. Despite a strong effort, the team fell 9-13 on Lotus in the first round of the Playoffs against чм vinEgret. We are proud of the team's effort and will be back stronger next season!",
        important: true
    },
    {
        date: "AUGUST 13, 2026",
        title: "CHAMPIONS OF VOLT VALORANT OPEN #1!",
        content: "VINFO Esports are the champions! After an incredible tournament run, the team took down N2xt valorant 2-0 in the Grand Finals to secure 1st place in the VOLT Valorant Open #1!",
        important: true
    },
    {
        date: "JULY 19, 2026",
        title: "2ND PLACE AT 3V3 RETAKE LAN & €200 CASHED!",
        content: "Woody, Dejwrix, and Yuki represented VINFO Esports today in a local 3v3 Retake LAN tournament. After an intense battle in the brackets, the team finished 2nd and cashed €200!",
        important: true
    },
    {
        date: "JULY 4, 2026",
        title: "2-0 DAY IN PREMIER, WE ARE 7TH!",
        content: "An incredibly successful day for VINFO Esports! We took down We Love Goths 13:9 and crushed Team Nocturnals 13:6, securing our 7th place in the Premier standings.",
        important: true
    },
    {
        date: "JULY 1, 2026",
        title: "100% CZECH ROSTER: WELCOME ADENY AND SNDR",
        content: "We are returning to our roots! We are now a 100% Czech roster once again. Woody and Rabadon are back in the main roster, joined by Adeny (Flex) and Sndr (Sub). The herd is ready to dominate.",
        important: false
    },
    {
        date: "JUNE 27, 2026",
        title: "THE HERD IS REBUILDING: LFP",
        content: "We are officially entering a rebuilding phase. Only Dejwrix and Teikov remain on the active roster. We are currently scouting for an Initiator, Smoker, and Sentinel to complete the new era of VINFO Esports.",
        important: false
    },
    {
        date: "JUNE 25, 2026",
        title: "ROSTER UPDATE: WETRIX LEAVES, KILLUA JOINS",
        content: "Wetrix has stepped down from the main roster. We thank him for his efforts and wish him the best. Taking his place as our Sentinel is Killua, who brings incredible firepower and tactical prowess to the team.",
        important: false
    },
    {
        date: "JUNE 13, 2026",
        title: "ADVANCING TO THE PLAYOFFS!",
        content: "After a tough 8:13 loss against biele zaby, we bounced back with a 13:8 victory over suai52 to secure our spot in the Premier Playoffs! The final showdown takes place next Saturday.",
        important: false
    },
    {
        date: "JUNE 5, 2026",
        title: "14th PLACE IN PREMIER",
        content: "We proudly secured the 14th spot in the Premier Contender Division! A huge thanks to the fans for their continued support as we climb our way to the top.",
        important: true
    },
    {
        date: "JUNE 4, 2026",
        title: "ROSTER UPDATE: WOODY JOINS, R1VVO LEAVES",
        content: "We are parting ways with R1VVO and wish him the best in his future endeavors. At the same time, we welcome Woody to our active roster as Sentinel, with Luky moving to the sub position alongside Tezzy.",
        important: false
    },
    {
        date: "JUNE 4, 2026",
        title: "WEBSITE REVAMPED",
        content: "VINFO Esports officially launched a brand new website complete with dynamic forms, improved SEO, and full bilingual support.",
        important: false
    },
    {
        date: "MAY 22, 2026",
        title: "ROSTER LOCKED IN",
        content: "The new VINFO Esports roster is officially locked in for the upcoming season. Weeks of tryouts and intense practice have forged a deadly core.",
        important: false
    }
];

const PLAYERS = {
    dejwrix: {
        name: 'Dejwrix',
        role: 'Captain / Entry Duelist',
        country: 'Czech Republic',
        age: 17,
        mains: 'Raze / Phoenix',
        img: 'dejwrix.jpg',
        imgPos: 'center 22%',
        links: [
            { label: 'VLR.GG', url: 'https://www.vlr.gg/player/62747/dejwrix' },
            { label: 'X / Twitter', url: 'https://x.com/dejwrix' }
        ],
        stats: [95, 88, 78, 92, 98, 70],
        gear: {
            Mouse: 'Razer Viper V3 Pro',
            DPI: '1600',
            Sens: '0.135',
            Monitor: 'ZOWIE XL2546K 240Hz'
        },
        crosshair: '0;c;1;s;1;P;o;1;d;1;f;0;0l;2;0v;0;0g;1;0o;0;0a;1;0f;0;1b;0;S;d;0'
    },
    teikov: {
        name: 'Teikov',
        realname: 'Matyáš Řehák',
        role: 'Duelist',
        country: 'Czech Republic',
        age: 17,
        mains: 'Neon / Jett',
        img: 'teikov.jpg',
        imgPos: 'center 18%',
        links: [
            { label: 'X / Twitter', url: 'https://x.com/teikovvlr' }
        ],
        stats: [95, 80, 85, 60, 95, 50],
        gear: {
            Mouse: 'Razer DeathAdder V3 Pro',
            DPI: '400',
            Sens: '0.45',
            Monitor: 'ZOWIE XL2566K 360Hz'
        },
        crosshair: '0;s;1;P;c;5;h;0;m;1;0l;4;0o;2;0a;1;0f;0;1b;0'
    },
    marcel: {
        name: 'Marcel',
        role: 'Substitute',
        country: 'Poland',
        age: 19,
        mains: 'Cypher / Killjoy',
        img: 'marcel.jpg',
        imgPos: 'center 35%',
        links: [
            { label: 'VLR.GG', url: 'https://www.vlr.gg/player/8525/marcel' },
            { label: 'X / Twitter', url: 'https://x.com/marceldzia' }
        ],
        stats: [82, 80, 86, 84, 70, 92],
        gear: {
            Mouse: 'ATK Dragonfly A9',
            DPI: '1600',
            Sens: '0.13',
            Monitor: 'ASUS TUF VG249QM1A 270Hz'
        },
        crosshair: '0;s;1;P;u;000000FF;o;1;0t;3;0l;1;0v;0;0g;1;0o;0;0a;1;0f;0;1t;1;1l;4;1g;1;1o;0;1a;1;1m;0;1f;0;S;s;0.61;o;1'
    }
};

/* ---------- helpers ---------- */
const MATCH_DURATION_H = 3;
const LIVE_BAR_LEAD_H = 12;
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Match dates/times are Czech time (Europe/Prague) for every visitor; CET/CEST switches automatically.
const pragueClock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Prague', hourCycle: 'h23',
    year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric'
});
// Prague wall-clock time of a timestamp, encoded as if it were UTC
function pragueWall(ts) {
    const p = {};
    pragueClock.formatToParts(ts).forEach(({ type, value }) => { p[type] = Number(value); });
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
}
const pragueOffset = ts => pragueWall(ts) - Math.floor(ts / 1000) * 1000;

function startOf(m) {
    const wall = Date.parse(`${m.date}T${m.time || '00:00'}:00Z`);
    if (Number.isNaN(wall)) return new Date(NaN);
    // Second pass keeps the offset right around the summer/winter time change
    return new Date(wall - pragueOffset(wall - pragueOffset(wall)));
}

const dayOf = m => new Date(`${m.date}T00:00:00Z`);
const fmtDate = m => {
    const d = dayOf(m);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

function fmtWhen(m) {
    const d = dayOf(m);
    const diff = Math.floor(d / 86400000) - Math.floor(pragueWall(Date.now()) / 86400000);
    const zone = pragueOffset(startOf(m).getTime()) === 7200000 ? 'CEST' : 'CET';
    const time = m.time ? ` • ${m.time} ${zone}` : '';
    if (diff === 0) return `TODAY${time}`;
    if (diff === 1) return `TOMORROW${time}`;
    return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}${time}`;
}

function matchState(m, now = Date.now()) {
    const start = startOf(m).getTime();
    if (now < start) return 'upcoming';
    if (now < start + MATCH_DURATION_H * 3600000) return 'live';
    return 'over';
}

function getNextMatch() {
    return MATCHES
        .filter(m => m.upcoming && matchState(m) !== 'over')
        .sort((a, b) => startOf(a) - startOf(b))[0] || null;
}

function getResults() {
    return MATCHES
        .filter(m => !m.upcoming && m.result)
        .sort((a, b) => b.date.localeCompare(a.date));
}

function countdownParts(target) {
    const dist = Math.max(0, target - Date.now());
    return {
        d: Math.floor(dist / 86400000),
        h: Math.floor((dist % 86400000) / 3600000),
        m: Math.floor((dist % 3600000) / 60000),
        s: Math.floor((dist % 60000) / 1000)
    };
}

const pad = n => String(n).padStart(2, '0');
const resultClass = r => (r === 'W' ? 'is-win' : r === 'L' ? 'is-loss' : 'is-draw');

/* ---------- match renderers ---------- */
function renderCountdownHTML(m) {
    const { d, h, m: mi, s } = countdownParts(startOf(m).getTime());
    return `<div class="countdown" aria-label="Countdown">
        <div><span>${pad(d)}</span><small>DAYS</small></div>
        <div><span>${pad(h)}</span><small>HRS</small></div>
        <div><span>${pad(mi)}</span><small>MIN</small></div>
        <div><span>${pad(s)}</span><small>SEC</small></div>
    </div>`;
}

function renderFeatured() {
    const el = document.getElementById('match-featured');
    if (!el) return;
    const next = getNextMatch();

    if (next) {
        const state = matchState(next);
        el.className = 'featured-match card is-upcoming';
        el.innerHTML = `
            <div class="featured-top">
                <span class="tag ${state === 'live' ? 'tag-live' : 'tag-green'}">${state === 'live' ? '● LIVE NOW' : 'NEXT MATCH'}</span>
                <span class="featured-when">${esc(fmtWhen(next))}</span>
            </div>
            <p class="featured-event">${esc(next.event)}${next.stage ? ' • ' + esc(next.stage) : ''}</p>
            <h3 class="featured-title">VINFO <span class="vs">vs</span> ${esc(next.opponent || 'TBD')}</h3>
            ${next.note ? `<p class="featured-note">${esc(next.note)}</p>` : ''}
            <div class="featured-countdown" data-countdown>${state === 'live' ? '<p class="live-text">Match in progress — tune in live</p>' : renderCountdownHTML(next)}</div>
            <div class="btn-row">
                <a class="btn btn-kick" href="${LINKS.kick}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-play"></i> Watch on Kick</a>
                <a class="btn btn-ghost" href="${LINKS.discord}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-discord"></i> Join Discord</a>
            </div>`;
        return;
    }

    const last = getResults()[0];
    if (!last) { el.innerHTML = ''; return; }
    const tagLabel = last.result === 'W' ? 'LATEST RESULT • WIN' : last.result === 'L' ? 'LATEST RESULT • LOSS' : 'LATEST RESULT';
    el.className = `featured-match card ${resultClass(last.result)}`;
    el.innerHTML = `
        <div class="featured-top">
            <span class="tag ${last.result === 'W' ? 'tag-green' : 'tag-red'}">${tagLabel}</span>
            <span class="featured-when">${esc(fmtDate(last))}</span>
        </div>
        <p class="featured-event">${esc(last.event)}</p>
        <div class="featured-score">
            <span class="team">VINFO</span>
            <span class="score ${resultClass(last.result)}">${esc(last.score)}</span>
            <span class="team">${esc(last.opponent)}</span>
        </div>
        ${last.note ? `<p class="featured-note">${esc(last.note)}</p>` : ''}
        <div class="featured-footer">
            <span class="featured-next"><i class="fa-regular fa-calendar"></i> Next match announced on Discord</span>
            <a class="btn btn-sm btn-ghost" href="${LINKS.discord}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-discord"></i> Get notified</a>
        </div>`;
}

function renderHeroStrip() {
    const el = document.getElementById('hero-match');
    if (!el) return;
    const next = getNextMatch();
    if (next) {
        const state = matchState(next);
        let right;
        if (state === 'live') {
            right = '<span class="tag tag-live">● LIVE</span>';
        } else {
            const { d, h, m } = countdownParts(startOf(next).getTime());
            right = `<span class="strip-count">${d > 0 ? d + 'd ' : ''}${pad(h)}h ${pad(m)}m</span>`;
        }
        el.innerHTML = `<a href="#matches" class="hero-strip is-upcoming">
            <span class="strip-label">${state === 'live' ? 'Live now' : 'Next match'}</span>
            <span class="strip-main">${esc(next.event)} <em>vs</em> ${esc(next.opponent || 'TBD')}</span>
            <span class="strip-when">${esc(fmtWhen(next))}</span>
            ${right}
        </a>`;
        return;
    }
    const last = getResults()[0];
    if (!last) { el.innerHTML = ''; return; }
    el.innerHTML = `<a href="#matches" class="hero-strip">
        <span class="strip-label">Latest result</span>
        <span class="strip-main">VINFO <b class="${resultClass(last.result)}">${esc(last.score)}</b> ${esc(last.opponent)}</span>
        <span class="strip-when">${esc(last.event)}</span>
    </a>`;
}

let showAllResults = false;
function renderResults() {
    const list = document.getElementById('results-list');
    const btn = document.getElementById('results-toggle');
    const record = document.getElementById('record');
    if (!list) return;

    const allRes = getResults();
    const next = getNextMatch();
    // Avoid duplicating the latest result right below the featured card when it is already shown above
    const pool = next ? allRes : allRes.slice(1);
    const LIMIT = 5;
    const shown = showAllResults ? pool : pool.slice(0, LIMIT);

    list.innerHTML = shown.map(m => `
        <li class="result-row ${resultClass(m.result)}">
            <span class="r-date">${esc(fmtDate(m))}</span>
            <span class="r-body">
                <span class="r-opp">vs ${esc(m.opponent)}</span>
                <span class="r-event">${esc(m.event)}${m.note ? ' • ' + esc(m.note) : ''}</span>
            </span>
            <span class="r-score">${esc(m.score)}</span>
        </li>`).join('');

    if (btn) {
        btn.hidden = pool.length <= LIMIT;
        btn.innerHTML = showAllResults
            ? 'Show less <i class="fa-solid fa-chevron-up"></i>'
            : `Show full match history (${allRes.length}) <i class="fa-solid fa-chevron-down"></i>`;
    }
    if (record) {
        const w = allRes.filter(m => m.result === 'W').length;
        const l = allRes.filter(m => m.result === 'L').length;
        record.innerHTML = `<span class="rec-w">${w}W</span><span class="rec-sep">–</span><span class="rec-l">${l}L</span>`;
    }
}

function renderLiveBar() {
    const bar = document.getElementById('live-bar');
    if (!bar) return;
    const next = getNextMatch();
    const header = document.querySelector('.site-header');
    let show = false;
    if (next) {
        const start = startOf(next).getTime();
        const now = Date.now();
        show = now >= start - LIVE_BAR_LEAD_H * 3600000;
        if (show) {
            const live = matchState(next) === 'live';
            bar.innerHTML = `
                <span class="lb-dot${live ? ' is-live' : ''}"></span>
                <strong>${live ? 'LIVE NOW' : 'MATCH DAY'}</strong>
                <span class="lb-text">${esc(next.event)} ${next.opponent && next.opponent !== 'TBD' ? 'vs ' + esc(next.opponent) + ' ' : ''}• ${esc(fmtWhen(next))}</span>
                <a href="${LINKS.kick}" target="_blank" rel="noopener noreferrer" class="lb-btn"><i class="fa-solid fa-play"></i> Watch</a>`;
        }
    }
    bar.hidden = !show;
    if (header) header.classList.toggle('has-live', show);
}

function tickCountdowns() {
    const next = getNextMatch();
    const box = document.querySelector('#match-featured [data-countdown]');
    if (next && box && matchState(next) === 'upcoming') {
        box.innerHTML = renderCountdownHTML(next);
    }
    const key = next ? `${next.date}${next.time}${matchState(next)}` : 'none';
    if (key !== tickCountdowns.lastKey) {
        tickCountdowns.lastKey = key;
        renderFeatured();
        renderResults();
        renderLiveBar();
    }
    renderHeroStrip();
}

/* ---------- news renderer ---------- */
let showAllNews = false;
function renderNews() {
    const wrap = document.getElementById('news-list');
    const btn = document.getElementById('news-toggle');
    if (!wrap) return;
    const items = showAllNews ? NEWS : NEWS.slice(0, 3);
    wrap.innerHTML = items.map(n => `
        <article class="news-card card${n.important ? ' is-important' : ''}">
            <time>${esc(n.date)}</time>
            <h3>${esc(n.title)}</h3>
            <p>${esc(n.content)}</p>
        </article>`).join('');
    if (btn) {
        btn.hidden = NEWS.length <= 3;
        btn.innerHTML = showAllNews
            ? 'Show less <i class="fa-solid fa-chevron-up"></i>'
            : `Older news (${NEWS.length - 3}) <i class="fa-solid fa-chevron-down"></i>`;
    }
}

/* ---------- player modal (radar + valorant crosshair) ---------- */
const VAL_COLOR_MAP = {
    0: '#FFFFFF', 1: '#00FF44', 2: '#A2FF00', 3: '#D4FF00',
    4: '#FFFF00', 5: '#00FFFF', 6: '#FF00A0', 7: '#FF1A1A'
};

function parseValorantCrosshairCode(code) {
    if (!code) return null;
    const tokens = code.split(';');
    const cfg = {
        color: '#FFFFFF',
        colorIdx: 0,
        hexColorEnabled: false,
        hexColorValue: 'FFFFFF',
        outlines: true,
        outlineOpacity: 0.5,
        outlineThickness: 1,
        centerDot: false,
        centerDotOpacity: 1,
        centerDotThickness: 2,
        showInnerLines: true,
        innerOpacity: 0.8,
        innerLenH: 6,
        innerLenV: 6,
        innerThick: 2,
        innerOffset: 3,
        innerIndependent: false,
        showOuterLines: false,
        outerOpacity: 0.35,
        outerLenH: 2,
        outerLenV: 2,
        outerThick: 2,
        outerOffset: 10,
        outerIndependent: false
    };

    let section = 'global';
    let explicitOuterToggle = null;
    let hasOuterParams = false;

    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t === 'P' || t === 'A' || t === 'S') {
            section = t;
            continue;
        }
        const k = t;
        const v = tokens[i + 1];
        if (v === undefined) continue;

        // Primary crosshair settings only exist in section P
        if (section === 'P') {
            if (k === 'c') {
                cfg.colorIdx = parseInt(v, 10);
            } else if (k === 'u') {
                let hex = v;
                if (hex.length >= 6) hex = hex.substring(0, 6);
                cfg.hexColorValue = hex;
            } else if (k === 'b') {
                // In Valorant profile strings, 'b;1' flags hexColorEnabled
                cfg.hexColorEnabled = (v === '1');
            } else if (k === 'h') {
                cfg.outlines = (v === '1');
            } else if (k === 'o') {
                cfg.outlineOpacity = parseFloat(v);
                if (cfg.outlineOpacity > 0 && cfg.outlines !== false) cfg.outlines = true;
            } else if (k === 't') {
                cfg.outlineThickness = parseInt(v, 10);
            } else if (k === 'd') {
                cfg.centerDot = (v === '1');
            } else if (k === 'a') {
                cfg.centerDotOpacity = parseFloat(v);
            } else if (k === 'z') {
                cfg.centerDotThickness = parseInt(v, 10);
            } else if (k === '0b') {
                cfg.showInnerLines = (v === '1');
            } else if (k === '0a') {
                cfg.innerOpacity = parseFloat(v);
            } else if (k === '0l') {
                cfg.innerLenH = parseInt(v, 10);
                if (!cfg.innerIndependent) cfg.innerLenV = cfg.innerLenH;
            } else if (k === '0v') {
                cfg.innerLenV = parseInt(v, 10);
            } else if (k === '0g') {
                cfg.innerIndependent = (v === '1');
            } else if (k === '0t') {
                cfg.innerThick = parseInt(v, 10);
            } else if (k === '0o') {
                cfg.innerOffset = parseInt(v, 10);
            } else if (k === '1b') {
                explicitOuterToggle = (v === '1');
            } else if (k === '1a') {
                cfg.outerOpacity = parseFloat(v);
            } else if (k === '1l') {
                cfg.outerLenH = parseInt(v, 10);
                if (!cfg.outerIndependent) cfg.outerLenV = cfg.outerLenH;
                hasOuterParams = true;
            } else if (k === '1v') {
                cfg.outerLenV = parseInt(v, 10);
                hasOuterParams = true;
            } else if (k === '1g') {
                cfg.outerIndependent = (v === '1');
            } else if (k === '1t') {
                cfg.outerThick = parseInt(v, 10);
                hasOuterParams = true;
            } else if (k === '1o') {
                cfg.outerOffset = parseInt(v, 10);
                hasOuterParams = true;
            }
        }
    }

    // Color resolution according to Riot format:
    // Custom hex color is active only if hexColorEnabled (b;1) is set
    if (cfg.hexColorEnabled && cfg.hexColorValue) {
        cfg.color = '#' + cfg.hexColorValue;
    } else if (cfg.colorIdx !== undefined && VAL_COLOR_MAP[cfg.colorIdx]) {
        cfg.color = VAL_COLOR_MAP[cfg.colorIdx];
    } else {
        cfg.color = '#FFFFFF';
    }

    if (!cfg.innerIndependent) cfg.innerLenV = cfg.innerLenH;
    if (!cfg.outerIndependent) cfg.outerLenV = cfg.outerLenH;

    cfg.showOuterLines = (explicitOuterToggle !== null) ? explicitOuterToggle : hasOuterParams;

    return cfg;
}

function renderCrosshairToContainer(code) {
    const container = document.getElementById('crosshair-preview-container');
    if (!container || !code) return;
    const cfg = parseValorantCrosshairCode(code);
    if (!cfg) return;

    const width = 160;
    const height = 160;
    const scale = 2;
    const cx = width / 2;
    const cy = height / 2;
    const ot = cfg.outlineThickness;

    const rects = [];
    if (cfg.centerDot) {
        const s = cfg.centerDotThickness;
        rects.push({ x: -s / 2, y: -s / 2, w: s, h: s, opacity: cfg.centerDotOpacity, isDot: true });
    }
    if (cfg.showInnerLines) {
        const off = cfg.innerOffset;
        const thick = cfg.innerThick;
        const lenH = cfg.innerLenH;
        const lenV = cfg.innerLenV;
        if (lenV > 0) {
            rects.push({ x: -thick / 2, y: -off - lenV, w: thick, h: lenV, opacity: cfg.innerOpacity });
            rects.push({ x: -thick / 2, y: off, w: thick, h: lenV, opacity: cfg.innerOpacity });
        }
        if (lenH > 0) {
            rects.push({ x: -off - lenH, y: -thick / 2, w: lenH, h: thick, opacity: cfg.innerOpacity });
            rects.push({ x: off, y: -thick / 2, w: lenH, h: thick, opacity: cfg.innerOpacity });
        }
    }
    if (cfg.showOuterLines) {
        const off = cfg.outerOffset;
        const thick = cfg.outerThick;
        const lenH = cfg.outerLenH;
        const lenV = cfg.outerLenV;
        if (lenV > 0) {
            rects.push({ x: -thick / 2, y: -off - lenV, w: thick, h: lenV, opacity: cfg.outerOpacity });
            rects.push({ x: -thick / 2, y: off, w: thick, h: lenV, opacity: cfg.outerOpacity });
        }
        if (lenH > 0) {
            rects.push({ x: -off - lenH, y: -thick / 2, w: lenH, h: thick, opacity: cfg.outerOpacity });
            rects.push({ x: off, y: -thick / 2, w: lenH, h: thick, opacity: cfg.outerOpacity });
        }
    }

    let outlinesSvg = '';
    if (cfg.outlines && cfg.outlineOpacity > 0) {
        rects.forEach(r => {
            const rx = cx + (r.x - ot) * scale;
            const ry = cy + (r.y - ot) * scale;
            const rw = (r.w + 2 * ot) * scale;
            const rh = (r.h + 2 * ot) * scale;
            outlinesSvg += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#000000" fill-opacity="${cfg.outlineOpacity}" />`;
        });
    }

    let coreSvg = '';
    // If center dot is active with 0-offset horizontal inner lines (e.g. Dejwrix/RieNs hybrid dot-box),
    // Valorant's core is the prominent white center dot, while inner lines define the wide outline frame.
    const isHybridDotBox = cfg.centerDot && cfg.innerOffset === 0 && cfg.innerLenV === 0 && cfg.innerLenH > 0;
    const visibleRects = isHybridDotBox ? rects.filter(r => r.isDot) : rects;

    visibleRects.forEach(r => {
        const rx = cx + r.x * scale;
        const ry = cy + r.y * scale;
        const rw = r.w * scale;
        const rh = r.h * scale;
        coreSvg += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${cfg.color}" fill-opacity="${r.opacity}" />`;
    });

    // Shooting Range Target backdrop provides high contrast for all colors (black, white, green, cyan)
    container.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" shape-rendering="crispEdges">
          <defs>
            <radialGradient id="valRangeBg" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stop-color="#475163" />
              <stop offset="50%" stop-color="#2a3240" />
              <stop offset="100%" stop-color="#181e28" />
            </radialGradient>
          </defs>
          <rect width="${width}" height="${height}" fill="url(#valRangeBg)" />
          <circle cx="${cx}" cy="${cy}" r="60" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <circle cx="${cx}" cy="${cy}" r="40" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
          <circle cx="${cx}" cy="${cy}" r="20" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1" />
          <line x1="0" y1="${cy}" x2="${width}" y2="${cy}" stroke="rgba(255,255,255,0.12)" stroke-width="1" stroke-dasharray="2,4" />
          <line x1="${cx}" y1="0" x2="${cx}" y2="${height}" stroke="rgba(255,255,255,0.12)" stroke-width="1" stroke-dasharray="2,4" />
          <g id="outlines">${outlinesSvg}</g>
          <g id="core">${coreSvg}</g>
        </svg>
    `;
}

function drawRadarChart(ctx, stats) {
    if (!ctx || !stats) return;
    const dpr = window.devicePixelRatio || 1;
    const size = 280;
    ctx.canvas.width = size * dpr;
    ctx.canvas.height = size * dpr;
    ctx.canvas.style.width = size + 'px';
    ctx.canvas.style.height = size + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 92;
    const sides = 6;
    const labels = ['ACS', 'K/D', 'HS %', 'Clutch', 'Entry', 'Flex'];

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
            const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
            const x = cx + radius * (r / 4) * Math.cos(angle);
            const y = cy + radius * (r / 4) * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
    }

    ctx.fillStyle = '#9aa4b2';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
        ctx.stroke();
        ctx.fillText(labels[i], cx + (radius + 22) * Math.cos(angle), cy + (radius + 22) * Math.sin(angle));
    }

    ctx.beginPath();
    ctx.fillStyle = 'rgba(255, 70, 85, 0.28)';
    ctx.strokeStyle = '#ff4655';
    ctx.lineWidth = 2;
    for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
        const val = stats[i] / 100;
        const x = cx + radius * val * Math.cos(angle);
        const y = cy + radius * val * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

let activePlayer = null;
function openPlayer(key) {
    const p = PLAYERS[key];
    const modal = document.getElementById('player-modal');
    if (!p || !modal) return;
    activePlayer = p;

    const img = document.getElementById('modal-img');
    img.style.backgroundImage = `url('${p.img}')`;
    img.style.backgroundPosition = p.imgPos || 'center';

    document.getElementById('modal-role').textContent = p.role;
    document.getElementById('modal-name').textContent = p.name;
    const real = document.getElementById('modal-realname');
    real.textContent = p.realname || '';
    real.hidden = !p.realname;

    document.getElementById('modal-details').innerHTML = `
        <dt>Country</dt><dd>${esc(p.country)}</dd>
        ${p.age ? `<dt>Age</dt><dd>${esc(p.age)}</dd>` : ''}
        <dt>Mains</dt><dd>${esc(p.mains)}</dd>`;

    document.getElementById('modal-socials').innerHTML = p.links
        .map(l => `<a class="btn btn-sm btn-ghost" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('');

    document.getElementById('modal-gear-info').innerHTML = Object.entries(p.gear)
        .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');

    renderCrosshairToContainer(p.crosshair);
    const copyBtn = document.getElementById('btn-copy-crosshair');
    copyBtn.textContent = 'Copy code';
    copyBtn.onclick = () => {
        navigator.clipboard.writeText(p.crosshair).catch(() => {});
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy code'; }, 1800);
    };

    switchTab('tab-overview');
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    modal.querySelector('.player-modal-close').focus();
}

function closePlayer() {
    const modal = document.getElementById('player-modal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function switchTab(id) {
    document.querySelectorAll('.modal-tab').forEach(t => {
        const active = t.dataset.tab === id;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.modal-tab-content').forEach(c => {
        c.hidden = c.id !== id;
    });
    if (id === 'tab-stats' && activePlayer) {
        const canvas = document.getElementById('radar-chart');
        if (canvas) drawRadarChart(canvas.getContext('2d'), activePlayer.stats);
    }
    if (id === 'tab-gear' && activePlayer) {
        renderCrosshairToContainer(activePlayer.crosshair);
    }
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded', () => {
    // Mobile nav toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        const setMenu = open => {
            navLinks.classList.toggle('nav-open', open);
            menuBtn.classList.toggle('open', open);
            menuBtn.setAttribute('aria-expanded', String(open));
        };
        menuBtn.addEventListener('click', e => {
            e.stopPropagation();
            setMenu(!navLinks.classList.contains('nav-open'));
        });
        navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
        document.addEventListener('click', e => { if (!e.target.closest('.navbar')) setMenu(false); });
        window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });
    }

    // Header elevation on scroll
    const header = document.querySelector('.site-header');
    const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Matches & news
    renderNews();
    tickCountdowns();
    setInterval(tickCountdowns, 1000);

    const resultsBtn = document.getElementById('results-toggle');
    if (resultsBtn) {
        resultsBtn.addEventListener('click', () => {
            showAllResults = !showAllResults;
            renderResults();
        });
    }
    const newsBtn = document.getElementById('news-toggle');
    if (newsBtn) {
        newsBtn.addEventListener('click', () => {
            showAllNews = !showAllNews;
            renderNews();
        });
    }

    // Subtle scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('is-visible');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
        reveals.forEach(el => io.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('is-visible'));
    }

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.closest('.faq-item');
            const open = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('open');
                i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            if (!open) {
                item.classList.add('open');
                q.setAttribute('aria-expanded', 'true');
                const ans = item.querySelector('.faq-answer');
                ans.style.maxHeight = ans.scrollHeight + 'px';
            }
        });
    });

    // Player modal
    document.querySelectorAll('[data-player]').forEach(card => {
        const open = () => openPlayer(card.dataset.player);
        card.addEventListener('click', e => { if (!e.target.closest('a')) open(); });
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
    });
    const modal = document.getElementById('player-modal');
    if (modal) {
        modal.querySelector('.player-modal-close').addEventListener('click', closePlayer);
        modal.addEventListener('click', e => { if (e.target === modal) closePlayer(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closePlayer(); });
        document.querySelectorAll('.modal-tab').forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));
    }

    // Copy buttons (email / discord tag)
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => {
            navigator.clipboard.writeText(btn.dataset.copy).catch(() => {});
            const prev = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
            setTimeout(() => { btn.innerHTML = prev; }, 1800);
        });
    });

    // Scrim form -> Discord webhook
    const scrimForm = document.getElementById('scrim-form');
    if (scrimForm) {
        scrimForm.addEventListener('submit', async e => {
            e.preventDefault();
            const val = id => document.getElementById(id).value.trim();
            const status = document.getElementById('scrim-status');
            const submitBtn = scrimForm.querySelector('button[type="submit"]');
            const webhookUrl = 'https://discord.com/api/webhooks/1512559018714071132/iG15uEITjL1ubuKrQ_nB6fh6HP5thv_mPKij7hcseAqzNKUqyF7TQp2-qtdPDR7MrT61';

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            status.hidden = true;

            const payload = {
                content: '🔔 New Scrim Request!',
                embeds: [{
                    title: '⚔️ Scrim Request: ' + val('scrim-team'),
                    color: 16729685,
                    fields: [
                        { name: 'Team / Tracker', value: val('scrim-team'), inline: true },
                        { name: 'Average Rank', value: val('scrim-rank'), inline: true },
                        { name: 'Discord Contact', value: val('scrim-contact'), inline: true },
                        { name: 'Message / Availability', value: val('scrim-msg') }
                    ],
                    timestamp: new Date().toISOString()
                }]
            };

            try {
                const res = await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) throw new Error('Request failed');
                status.textContent = 'Request sent — we will reach out on Discord.';
                status.className = 'form-status is-ok';
                scrimForm.reset();
            } catch (err) {
                console.error('Webhook error:', err);
                status.textContent = 'Could not send request. Please message us directly on Discord.';
                status.className = 'form-status is-error';
            } finally {
                status.hidden = false;
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send request';
            }
        });
    }

    // Dynamic copyright year
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
});
