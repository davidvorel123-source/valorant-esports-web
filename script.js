/* =========================================================
   VINFO Esports — site script
   ---------------------------------------------------------
   HOW TO UPDATE THE SITE
   1) New match / result -> add ONE object at the top of MATCHES:
      - Upcoming match:
        { date: '2026-12-14', time: '19:00', event: 'Valorant Premier', opponent: 'TBD', upcoming: true },
      - Finished match:
        { date: '2026-12-14', event: 'Valorant Premier', opponent: 'Team X', score: '13:9', result: 'W', note: 'Map: Ascent' },
      Hero strip, featured card, live bar, results, filters, form & W-L record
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
    { date: "2026-12-27", event: "Ascent Breakout Series OVERDRIVE", opponent: "Fani Jakuba Sefczenki", score: "11:13", result: "L" },
    { date: "2026-12-27", event: "Ascent Breakout Series OVERDRIVE", opponent: "MAKARA", score: "13:9", result: "W" },
    { date: "2026-12-27", event: "Ascent Breakout Series OVERDRIVE", opponent: "badli0ns", score: "13:8", result: "W" },
    { date: "2026-12-21", event: "Wolvesden Invitational", opponent: "Zyne AC", score: "15:17", result: "L", note: "Overtime Thriller • vs Seed #1" },
    { date: "2026-12-21", event: "Wolvesden Invitational", opponent: "UMECYB", score: "13:2", result: "W", note: "Opening Round • Seed #4 vs #5" },
    { date: "2026-12-10", event: "EVC | The Surge #15 (BO3)", opponent: "VIGIL Esports", score: "1:2", result: "L", note: "Playoffs Round 1 • 7:13 (Sunset), 14:12 (OT), 7:13 • Seed #20 vs #45" },
    { date: "2026-12-08", event: "Tournament (BO1)", opponent: "Family", score: "7:13", result: "L", note: "Round 3 • Map: Abyss" },
    { date: "2026-12-08", event: "Tournament (BO1)", opponent: "K5 Valorant", score: "13:5", result: "W", note: "Map: Lotus" },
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
        date: "DECEMBER 27, 2026",
        title: "TWO WINS AT ASCENT BREAKOUT SERIES OVERDRIVE",
        content: "VINFO Esports won two of three matches at the Ascent Breakout Series OVERDRIVE. We beat badli0ns 13-8 and MAKARA 13-9 before a narrow 11-13 loss to Fani Jakuba Sefczenki. GGWP to all three teams!",
        important: true
    },
    {
        date: "DECEMBER 21, 2026",
        title: "WOLVESDEN INVITATIONAL: 13-2 OVER UMECYB & 15-17 OT THRILLER VS ZYNE AC",
        content: "VINFO Esports opened tonight's Wolvesden Invitational with a dominant 13-2 victory over UMECYB before pushing #1 seed Zyne AC all the way to double overtime in an intense 15-17 battle. Huge fight from the squad — GGWP to both teams!",
        important: true
    },
    {
        date: "DECEMBER 10, 2026",
        title: "THE SURGE #15 PLAYOFFS: HARD-FOUGHT 1-2 VS VIGIL ESPORTS",
        content: "A fierce three-map BO3 against VIGIL Esports in Round 1 of the EVC | The Surge #15 playoffs ends in a close 1-2 defeat. After dropping Sunset (7-13), VINFO bounced back with a clutch 14-12 overtime win on Map 2 before falling 7-13 in the decider. GGWP to VIGIL Esports — back to the grind!",
        important: true
    },
    {
        date: "DECEMBER 8, 2026",
        title: "13-5 OVER K5 VALORANT, 7-13 VS FAMILY",
        content: "A split tournament night for VINFO Esports. We took down K5 Valorant 13-5 on Lotus, then lost 7-13 to Family on Abyss in Round 3. GGWP to both teams!",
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
        role: 'Duelist',
        country: 'Czech Republic',
        age: 17,
        mains: 'Neon / Jett',
        img: 'teikov.jpg',
        imgPos: 'center 18%',
        links: [
            { label: 'VLR.GG', url: 'https://www.vlr.gg/player/72528/teikov' },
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

const icon = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ext = 'target="_blank" rel="noopener noreferrer"';
const RESULT_WORD = { W: 'Win', L: 'Loss' };

/* ---------- match renderers ---------- */
function renderCountdownHTML(m) {
    const { d, h, m: mi, s } = countdownParts(startOf(m).getTime());
    return `<div class="countdown" role="timer" aria-label="Time until match">
        <div><span>${pad(d)}</span><small>days</small></div>
        <div><span>${pad(h)}</span><small>hrs</small></div>
        <div><span>${pad(mi)}</span><small>min</small></div>
        <div><span>${pad(s)}</span><small>sec</small></div>
    </div>`;
}

const scoreHTML = score => {
    const [us, them] = String(score).split(':');
    if (them === undefined) return `<b class="us">${esc(score)}</b>`;
    return `<b class="us">${esc(us)}</b><i>:</i><b>${esc(them)}</b>`;
};

function renderFeatured() {
    const el = document.getElementById('match-featured');
    if (!el) return;
    const next = getNextMatch();

    if (next) {
        const live = matchState(next) === 'live';
        el.className = `featured is-upcoming${live ? ' is-live' : ''}`;
        el.innerHTML = `
            <p class="featured-top"><strong>${live ? 'Live now' : 'Next match'}</strong><span>${esc(fmtWhen(next))}</span></p>
            <h3 class="featured-title">VINFO <span>vs</span> ${esc(next.opponent || 'TBD')}</h3>
            <p class="featured-event">${esc(next.event)}${next.stage ? ' • ' + esc(next.stage) : ''}</p>
            ${next.note ? `<p class="featured-note">${esc(next.note)}</p>` : ''}
            <div data-countdown>${live ? '<p class="featured-note">Match in progress. Tune in live.</p>' : renderCountdownHTML(next)}</div>
            <div class="btn-row">
                <a class="btn btn-primary" href="${LINKS.kick}" ${ext}>${icon('kick')} Watch on Kick</a>
                <a class="btn btn-ghost" href="${LINKS.discord}" ${ext}>${icon('discord')} Join Discord</a>
            </div>`;
        return;
    }

    const last = getResults()[0];
    if (!last) { el.innerHTML = ''; return; }
    el.className = `featured ${resultClass(last.result)}`;
    el.innerHTML = `
        <p class="featured-top"><strong>Latest result</strong><span>${esc(fmtDate(last))}</span></p>
        <div class="scoreline${last.opponent.length > 14 ? ' is-long' : ''}">
            <span class="team">VINFO</span>
            <span class="score">${scoreHTML(last.score)}</span>
            <span class="team">${esc(last.opponent)}</span>
        </div>
        <p class="featured-event">${esc(last.event)}</p>
        ${last.note ? `<p class="featured-note">${esc(last.note)}</p>` : ''}
        <a class="text-link" href="${LINKS.discord}" ${ext}>Next match is announced on Discord ${icon('arrow')}</a>`;
}

// Scoreboard rail under the hero: the next match (or the latest result) and the results before it
function renderHeroStrip() {
    const el = document.getElementById('hero-match');
    if (!el) return;
    const next = getNextMatch();
    const results = getResults();
    let lead = '';
    if (next) {
        const live = matchState(next) === 'live';
        const { d, h, m } = countdownParts(startOf(next).getTime());
        lead = `<a href="#matches" class="rail-lead${live ? ' is-live' : ''}">
            <span>${live ? 'Live now' : `Next match in ${d > 0 ? d + 'd ' : ''}${pad(h)}h ${pad(m)}m`}</span>
            <strong>VINFO <i>vs</i> ${esc(next.opponent || 'TBD')}</strong>
            <span>${esc(next.event)}, ${esc(fmtWhen(next))}</span>
        </a>`;
    } else if (results.length) {
        const last = results.shift();
        lead = `<a href="#matches" class="rail-lead">
            <span>Latest result</span>
            <strong>VINFO <b>${esc(last.score)}</b> ${esc(last.opponent)}</strong>
            <span>${esc(last.event)}</span>
        </a>`;
    }
    const html = lead && `<div class="container">${lead}${results.slice(0, 5).map(m => `
        <a href="#matches" class="rail-item ${resultClass(m.result)}">
            <span>${esc(fmtDate(m).replace(/ \d{4}$/, ''))}</span>
            <strong>${esc(m.score)}</strong>
            <span class="rail-opp">${esc(m.opponent)}</span>
        </a>`).join('')}</div>`;
    // Runs every second, so touch the page only when something changed
    if (html !== renderHeroStrip.last) {
        renderHeroStrip.last = html;
        el.innerHTML = html;
    }
}

// Win-loss record, win rate and current form, all counted from MATCHES
function renderRecord() {
    const el = document.getElementById('record');
    if (!el) return;
    const all = getResults();
    const w = all.filter(m => m.result === 'W').length;
    const l = all.filter(m => m.result === 'L').length;
    if (!all.length) { el.innerHTML = ''; return; }
    const form = all.slice(0, 10).reverse();
    let run = 0, streak = 0;
    all.slice().reverse().forEach(m => { run = m.result === 'W' ? run + 1 : 0; streak = Math.max(streak, run); });
    el.innerHTML = `
        <p class="record-main"><strong>${w}<i>–</i>${l}</strong><span>Wins and losses</span></p>
        <p class="record-rate"><strong>${Math.round(w / Math.max(1, w + l) * 100)}%</strong><span>Win rate</span></p>
        <p><strong>${all.length}</strong><span>Matches played</span></p>
        <p class="record-rate"><strong>${streak}</strong><span>Best win streak</span></p>
        <div class="record-form">
            <ol>${form.map(m => `<li class="${resultClass(m.result)}" title="${esc(`${RESULT_WORD[m.result] || 'Draw'} ${m.score} vs ${m.opponent}`)}">${esc(m.result)}</li>`).join('')}</ol>
            <span>Last ${form.length}, newest on the right</span>
        </div>`;
}

// Filters appear by themselves when MATCHES has results for them
const COMPETITIONS = [
    { id: 'all', label: 'All', test: () => true },
    { id: 'premier', label: 'Premier', test: m => /premier/i.test(m.event) },
    { id: 'wolvesden', label: 'Wolvesden', test: m => /wolvesden/i.test(m.event) },
    { id: 'vct', label: 'VCT', test: m => /vct/i.test(m.event) },
    { id: 'other', label: 'Other', test: m => !/premier|wolvesden|vct/i.test(m.event) }
];
const RESULTS_LIMIT = 6;
let showAllResults = false;
let activeCompetition = 'all';

function renderResults() {
    const list = document.getElementById('results-list');
    const btn = document.getElementById('results-toggle');
    const filter = document.getElementById('results-filter');
    if (!list) return;

    const all = getResults();
    if (filter) {
        filter.innerHTML = COMPETITIONS
            .map(c => ({ ...c, n: all.filter(c.test).length }))
            .filter(c => c.n)
            .map(c => `<button type="button" data-competition="${c.id}" aria-pressed="${c.id === activeCompetition}">${c.label} <span>${c.n}</span></button>`)
            .join('');
    }

    const pool = all.filter(COMPETITIONS.find(c => c.id === activeCompetition).test);
    const shown = showAllResults ? pool : pool.slice(0, RESULTS_LIMIT);
    list.innerHTML = shown.map(m => `
        <li class="${resultClass(m.result)}">
            <span class="r-result" aria-label="${RESULT_WORD[m.result] || 'Draw'}">${esc(m.result)}</span>
            <span class="r-score">${esc(m.score)}</span>
            <span class="r-body"><strong>${esc(m.opponent)}</strong>${m.note ? `<span>${esc(m.note)}</span>` : ''}</span>
            <span class="r-event">${esc(m.event)}</span>
            <span class="r-date">${esc(fmtDate(m))}</span>
        </li>`).join('');

    if (btn) {
        btn.hidden = pool.length <= RESULTS_LIMIT;
        btn.textContent = showAllResults ? 'Show less' : `Show all ${pool.length} results`;
    }
}

// Every match of the season as one bar: up is a win, down is a loss, longer means more one-sided
let seasonPick = -1;
const margin = m => {
    const [us, them] = String(m.score).split(':').map(Number);
    return us + them > 0 ? Math.abs(us - them) / Math.max(us, them) : 0;
};
function renderSeason() {
    const el = document.getElementById('season');
    if (!el) return;
    const all = getResults().reverse();
    if (!all.length) { el.innerHTML = ''; return; }
    const { test, label } = COMPETITIONS.find(c => c.id === activeCompetition);
    const active = all.filter(test);
    const w = active.filter(m => m.result === 'W').length;
    const l = active.filter(m => m.result === 'L').length;
    const months = all.reduce((acc, m) => {
        const key = m.date.slice(0, 7);
        if (acc.length && acc[acc.length - 1].key === key) acc[acc.length - 1].n++;
        else acc.push({ key, n: 1 });
        return acc;
    }, []);
    seasonPick = all.reduce((last, m, i) => (test(m) ? i : last), -1);
    el.innerHTML = `
        <div class="season-info"><p id="season-pick" aria-live="polite"></p><p><strong>${w}–${l}</strong> ${activeCompetition === 'all' ? 'overall' : `in ${esc(label)}`}</p></div>
        <div class="season-plot" id="season-plot" tabindex="0" role="group" aria-label="All ${all.length} matches of the season, oldest first. Use the left and right arrow keys to read them. The same results are listed below.">
            ${all.map(m => `<i class="${resultClass(m.result)}${test(m) ? '' : ' is-off'}"><b style="height: ${(3 + margin(m) * 47).toFixed(1)}%"></b></i>`).join('')}
        </div>
        <div class="season-months" aria-hidden="true">${months.map(m => `<span style="flex-grow: ${m.n}"${m.n < 6 ? ' class="is-short"' : ''}>${m.n > 1 ? MONTHS[Number(m.key.slice(5)) - 1] : ''}</span>`).join('')}</div>
        <p class="season-key">Each bar is one match. Wins point up, losses point down, and longer bars were more one-sided.</p>`;
    pickSeason(seasonPick);
}
function pickSeason(i) {
    const all = getResults().reverse();
    const m = all[i];
    if (!m) return;
    seasonPick = i;
    document.querySelectorAll('#season-plot i').forEach((bar, n) => bar.classList.toggle('is-picked', n === i));
    document.getElementById('season-pick').innerHTML =
        `<span>${esc(fmtDate(m))}</span> <strong>${RESULT_WORD[m.result] || 'Draw'} ${esc(m.score)} vs ${esc(m.opponent)}</strong> <span>${esc(m.event)}</span>`;
}

function renderLiveBar() {
    const bar = document.getElementById('live-bar');
    if (!bar) return;
    const next = getNextMatch();
    const show = !!next && Date.now() >= startOf(next).getTime() - LIVE_BAR_LEAD_H * 3600000;
    if (show) {
        const live = matchState(next) === 'live';
        const opponent = next.opponent && next.opponent !== 'TBD' ? `vs ${next.opponent}, ` : '';
        bar.innerHTML = `
            <strong${live ? ' class="is-live"' : ''}>${live ? 'Live now' : 'Match day'}</strong>
            <span>${esc(opponent + next.event)}, ${esc(fmtWhen(next))}</span>
            <a href="${LINKS.kick}" ${ext}>Watch on Kick</a>`;
    }
    bar.hidden = !show;
}

function tickCountdowns() {
    const next = getNextMatch();
    const box = document.querySelector('#match-featured [data-countdown]');
    if (next && box && matchState(next) === 'upcoming') {
        box.innerHTML = renderCountdownHTML(next);
    }
    // The live bar can also appear while the same match is still upcoming
    const soon = !!next && Date.now() >= startOf(next).getTime() - LIVE_BAR_LEAD_H * 3600000;
    const key = next ? `${next.date}${next.time}${matchState(next)}${soon}` : 'none';
    if (key !== tickCountdowns.lastKey) {
        tickCountdowns.lastKey = key;
        renderFeatured();
        renderRecord();
        renderSeason();
        renderResults();
        renderLiveBar();
    }
    renderHeroStrip();
}

/* ---------- news renderer ---------- */
const NEWS_LIMIT = 6;
let showAllNews = false;

// Emojis stay in NEWS for Discord/X posts, the site shows clean text
const cleanText = s => String(s ?? '')
    .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D]/gu, '')
    .replace(/(\d)-(?=\d)/g, '$1\u2060-\u2060') // keep scores like 13-2 on one line
    .replace(/\s{2,}/g, ' ').trim();
const newsDate = s => String(s ?? '').toLowerCase().replace(/^[a-z]/, c => c.toUpperCase());

function renderNews() {
    const lead = document.getElementById('news-lead');
    const list = document.getElementById('news-list');
    const btn = document.getElementById('news-toggle');
    if (!lead || !list || !NEWS.length) return;

    const [first, ...rest] = NEWS;
    lead.innerHTML = `
        <article>
            <time>${esc(newsDate(first.date))}</time>
            <h3>${esc(cleanText(first.title))}</h3>
            <p>${esc(cleanText(first.content))}</p>
        </article>`;
    list.innerHTML = (showAllNews ? rest : rest.slice(0, NEWS_LIMIT)).map(n => `
        <details>
            <summary><time>${esc(newsDate(n.date))}</time><span>${esc(cleanText(n.title))}</span>${icon('plus')}</summary>
            <p>${esc(cleanText(n.content))}</p>
        </details>`).join('');
    if (btn) {
        btn.hidden = rest.length <= NEWS_LIMIT;
        btn.textContent = showAllNews ? 'Show less' : `Show all ${NEWS.length} stories`;
    }
}

/* ---------- player profile (valorant crosshair) ---------- */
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

function crosshairShapes(code) {
    const cfg = parseValorantCrosshairCode(code);
    if (!cfg) return '';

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

    return outlinesSvg + coreSvg;
}

function renderCrosshairToContainer(code) {
    const container = document.getElementById('crosshair-preview-container');
    if (!container || !code) return;
    const width = 160, height = 160, cx = 80, cy = 80;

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
          ${crosshairShapes(code)}
        </svg>
    `;
}

const STAT_LABELS = ['ACS', 'K/D', 'HS %', 'Clutch', 'Entry', 'Flex'];

function copyWithFeedback(btn, text) {
    if (btn.dataset.busy) return;
    const prev = btn.innerHTML;
    const done = html => {
        btn.dataset.busy = '1';
        btn.innerHTML = html;
        setTimeout(() => { btn.innerHTML = prev; delete btn.dataset.busy; }, 1800);
    };
    const copied = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
    // If the browser blocks copying, show the text so it can be copied by hand
    copied.then(() => done(`${icon('check')} Copied`), () => window.prompt('Copy this:', text));
}

const specHTML = rows => rows.filter(([, v]) => v)
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

let activePlayer = null;
function openPlayer(key) {
    const p = PLAYERS[key];
    const modal = document.getElementById('player-modal');
    if (!p || !modal) return;
    activePlayer = p;

    const img = document.getElementById('modal-img');
    img.src = p.img;
    img.alt = p.name;
    img.style.objectPosition = p.imgPos || 'center';

    document.getElementById('modal-name').textContent = p.name;
    document.getElementById('modal-role').textContent = p.role;
    document.getElementById('modal-details').innerHTML = specHTML([['Country', p.country], ['Age', p.age], ['Mains', p.mains]]);
    document.getElementById('modal-stats').innerHTML = p.stats
        .map((v, i) => `<div><dt>${STAT_LABELS[i]}</dt><dd><span style="width: ${Number(v)}%"></span></dd></div>`).join('');
    document.getElementById('modal-gear-info').innerHTML = specHTML(Object.entries(p.gear));
    document.getElementById('modal-socials').innerHTML = p.links
        .map(l => `<a class="btn btn-sm btn-ghost" href="${esc(l.url)}" ${ext}>${esc(l.label)}</a>`).join('');
    renderCrosshairToContainer(p.crosshair);

    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add('modal-open');
}

/* ---------- the range: a 20 target warm-up with the players' real crosshairs ---------- */
function initRange() {
    const arena = document.getElementById('range-arena');
    const picker = document.getElementById('range-picker');
    if (!arena || !picker) return;
    const TARGETS = 20;
    const cross = arena.querySelector('.range-cross');
    const target = arena.querySelector('.range-target');
    const panel = arena.querySelector('.range-panel');
    const title = panel.querySelector('h3');
    const text = panel.querySelector('p');
    const start = panel.querySelector('button');
    const hud = arena.querySelector('.range-hud');
    let key = Object.keys(PLAYERS)[0];
    let hits = 0, shots = 0, shownAt = 0, times = [], running = false;

    const readBest = () => { try { return Number(localStorage.getItem('vinfo_range_best')) || 0; } catch (e) { return 0; } };
    const saveBest = v => { try { localStorage.setItem('vinfo_range_best', v); } catch (e) {} };

    const pick = k => {
        key = k;
        picker.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.crosshair === k)));
        cross.innerHTML = `<svg viewBox="0 0 160 160" width="160" height="160" shape-rendering="crispEdges">${crosshairShapes(PLAYERS[k].crosshair)}</svg>`;
    };
    picker.innerHTML = Object.entries(PLAYERS)
        .map(([k, p]) => `<button type="button" data-crosshair="${k}" aria-pressed="false">${esc(p.name)}</button>`).join('');
    picker.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.crosshair); });
    pick(key);

    const move = e => {
        const box = arena.getBoundingClientRect();
        cross.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px)`;
    };
    const showHud = () => { hud.textContent = `${hits} / ${TARGETS}`; };
    const spawn = () => {
        const size = target.offsetWidth;
        target.style.left = `${20 + Math.random() * (arena.clientWidth - size - 40)}px`;
        target.style.top = `${56 + Math.random() * (arena.clientHeight - size - 76)}px`;
        shownAt = performance.now();
    };
    const stop = () => {
        running = false;
        arena.classList.remove('is-running');
    };
    const finish = () => {
        stop();
        const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
        const accuracy = Math.round(hits / shots * 100);
        const best = readBest();
        const record = !best || avg < best;
        if (record) saveBest(avg);
        title.textContent = `${avg} ms per target`;
        text.textContent = `${accuracy}% accuracy with ${PLAYERS[key].name}'s crosshair. ${record ? 'That is your new best.' : `Your best is ${best} ms.`}`;
        start.textContent = 'Go again';
        start.focus({ preventScroll: true });
    };

    start.addEventListener('click', e => {
        e.stopPropagation();
        hits = 0; shots = 0; times = []; running = true;
        arena.classList.add('is-running');
        // The whole range has to be on screen, otherwise some targets could not be hit
        const box = arena.getBoundingClientRect();
        if (box.top < 70 || box.bottom > window.innerHeight) window.scrollBy({ top: box.top - Math.max(76, (window.innerHeight - box.height) / 2), behavior: 'instant' });
        move(e);
        showHud();
        spawn();
    });
    arena.addEventListener('pointermove', move);
    arena.addEventListener('pointerdown', e => {
        if (!running) return;
        e.preventDefault();
        move(e);
        shots++;
        const t = target.getBoundingClientRect();
        const r = t.width / 2;
        if (Math.hypot(e.clientX - t.left - r, e.clientY - t.top - r) > r) return;
        times.push(performance.now() - shownAt);
        hits++;
        showHud();
        if (hits === TARGETS) finish(); else spawn();
    });
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape' || !running) return;
        stop();
        title.textContent = 'Stopped';
        text.textContent = 'Ready when you are.';
        start.textContent = 'Start again';
    });
    const copy = document.getElementById('range-copy');
    copy.addEventListener('click', () => copyWithFeedback(copy, PLAYERS[key].crosshair));
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded', () => {
    // Mobile nav toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.getElementById('nav-links');
    const setMenu = open => {
        navLinks.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('is-open')));
    navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', e => { if (!e.target.closest('.navbar')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    // Matches & news
    renderNews();
    tickCountdowns();
    setInterval(tickCountdowns, 1000);

    document.getElementById('results-toggle').addEventListener('click', () => {
        showAllResults = !showAllResults;
        renderResults();
        if (!showAllResults) document.getElementById('results-filter').scrollIntoView({ block: 'center' });
    });
    document.getElementById('results-filter').addEventListener('click', e => {
        const btn = e.target.closest('[data-competition]');
        if (!btn) return;
        activeCompetition = btn.dataset.competition;
        showAllResults = false;
        renderSeason();
        renderResults();
        document.querySelector(`[data-competition="${activeCompetition}"]`).focus();
    });
    document.getElementById('news-toggle').addEventListener('click', () => {
        showAllNews = !showAllNews;
        renderNews();
        if (!showAllNews) document.getElementById('news').scrollIntoView();
    });

    // Highlight the section being read in the navigation
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.filter(en => en.isIntersecting).forEach(en => {
                navLinks.querySelectorAll('a').forEach(a => {
                    if (a.hash === `#${en.target.id}`) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -54% 0px' });
        document.querySelectorAll('main > section').forEach(s => io.observe(s));
    }

    initRange();

    // Season chart: pointer, touch and arrow keys pick a match
    const season = document.getElementById('season');
    season.addEventListener('pointermove', e => {
        const plot = e.target.closest('#season-plot');
        if (!plot) return;
        const box = plot.getBoundingClientRect();
        const n = plot.children.length;
        const i = Math.min(n - 1, Math.max(0, Math.floor((e.clientX - box.left) / box.width * n)));
        if (i !== seasonPick) pickSeason(i);
    });
    season.addEventListener('pointerdown', e => {
        const i = [...document.querySelectorAll('#season-plot i')].indexOf(e.target.closest('i'));
        if (i >= 0) pickSeason(i);
    });
    season.addEventListener('keydown', e => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const bars = document.getElementById('season-plot').children;
        let i = seasonPick + step;
        while (bars[i] && bars[i].classList.contains('is-off')) i += step;
        if (bars[i]) pickSeason(i);
    });

    // Scroll motion: headings rise into place, the manifesto fills in word by word
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
        const rise = new IntersectionObserver(entries => entries.forEach(en => {
            if (en.isIntersecting) { en.target.classList.add('is-in'); rise.unobserve(en.target); }
        }), { rootMargin: '0px 0px -8% 0px' });
        document.querySelectorAll('.section h2, .season, .trophies li, .player').forEach(el => {
            // Anything already on screen or above stays as it is
            if (el.closest('.about') || el.getBoundingClientRect().top < window.innerHeight) return;
            el.classList.add('rise');
            rise.observe(el);
        });

        const manifesto = document.querySelector('.about h2');
        manifesto.setAttribute('aria-label', manifesto.textContent.trim());
        manifesto.querySelectorAll('span').forEach(line => {
            line.innerHTML = line.textContent.split(' ').map(w => `<b aria-hidden="true">${esc(w)}</b>`).join(' ');
        });
        const words = [...manifesto.querySelectorAll('b')];
        const fill = () => {
            const box = manifesto.getBoundingClientRect();
            const p = (window.innerHeight * 0.85 - box.top) / (window.innerHeight * 0.55);
            words.forEach((w, i) => w.classList.toggle('is-lit', p * words.length > i));
        };
        window.addEventListener('scroll', fill, { passive: true });
        fill();
    }

    // Player profiles: the whole card is clickable, the name is the real button
    document.querySelectorAll('[data-player]').forEach(card => {
        card.addEventListener('click', e => { if (!e.target.closest('a')) openPlayer(card.dataset.player); });
    });
    const modal = document.getElementById('player-modal');
    modal.querySelector('.profile-close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', () => document.body.classList.remove('modal-open'));
    document.getElementById('btn-copy-crosshair').addEventListener('click', e => {
        if (activePlayer) copyWithFeedback(e.currentTarget, activePlayer.crosshair);
    });

    // Copy buttons (email / discord tag)
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => copyWithFeedback(btn, btn.dataset.copy));
    });

    document.getElementById('year').textContent = new Date().getFullYear();
});
