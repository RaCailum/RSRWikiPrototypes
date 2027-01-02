(() => {
  const FORM_STATES = {
    normal: {
      hud: 'FORM // BASELINE AMBER KROWEN',
      title: 'Baseline · Normal Coloration',
      desc: 'Muted yellow & white fur seen in pre-Birch flashbacks (Encounter at Tisiphone Tower) and through Rio Narro’s POV prior to Jethro infection.',
      img: 'assets/forza-normal.webp',
      alt: 'Forza Ninetails baseline Amber Krowen appearance with muted yellow and white fur',
      rounded: false,
      galleryIdx: 5
    },
    bloodtiger: {
      hud: 'FORM // SHARD OF JETHRO · BLOODTIGER',
      title: 'Post-Infection · Bloodtiger Signature',
      desc: 'Permanent shift to crimson red & white fur observed across Forza’s Tier POV. Signals ongoing Shard occupation—even while Forza holds restraint.',
      img: 'assets/forza-bloodtiger.webp',
      alt: 'Forza Ninetails Bloodtiger coloration with crimson red and white fur',
      rounded: false,
      galleryIdx: 1
    },
    gotanenks: {
      hud: 'LOADOUT // GOTANENKS RELIC SYSTEM',
      title: 'Armored · Gotanenks Configuration',
      desc: 'Hooded Sun Jin / Nightfall relic armor crafted with Tanuki fragments, paired with Himmel & Hölle, 12 hovering Dragon Fangs, and wrist knife feeders.',
      img: 'assets/forza-gotanenks.webp',
      alt: 'Forza Ninetails wearing hooded Gotanenks relic cloak and armor',
      rounded: false,
      galleryIdx: 2
    },
    shadow: {
      hud: 'STATE // NIGHTMARE EFFIGY & HÖLLE',
      title: 'Relapse Effigy · Unrestrained Nightmare',
      desc: 'Dark, feral silhouette drawn from the Varuna dossier: black fur, burning orange eyes, and Hölle blazing inside a violet nightmare aura.',
      img: 'assets/forza-shadow.webp',
      alt: 'Shadow effigy of Forza Ninetails holding glowing orange Varunium blade Hölle',
      rounded: true,
      galleryIdx: 3
    }
  };

  const GALLERY_ITEMS = [
    {
      kicker: 'BASELINE STANCE',
      title: 'Forza Ninetails — Pre-Infection Operator',
      img: 'assets/forza-stance.webp',
      caption: 'Cross-armed reconnaissance posture in muted yellow & white fur with tactical leather harness and twin Varunium sword hilts.'
    },
    {
      kicker: 'POST-INFECTION SHIFT',
      title: 'Forza Ninetails — Bloodtiger Coloration',
      img: 'assets/forza-stance-bt.webp',
      caption: 'Forza is the only known Shard-bearer whose fur shifts permanently from yellow and white to crimson and white—remaining red even in calm moments.'
    },
    {
      kicker: 'RELIC LOADOUT',
      title: 'Gotanenks Armor — Hooded Relic Configuration',
      img: 'assets/forza-gotanenks.webp',
      caption: 'Nightfall-derived close-quarters system incorporating Tanuki relic fragments, cloak-buffer draping, Spinal System needles, and 12 Dragon Fangs.'
    },
    {
      kicker: 'VARUNA DOSSIER STUDY',
      title: 'Shadow Effigy Wielding “Hölle”',
      img: 'assets/forza-shadow.webp',
      caption: 'Official Varuna lore study depicting Forza’s shadow-wreathed aspect gripping the orange-glowing Varunium katana Hölle.'
    },
    {
      kicker: 'PROFILE STUDY',
      title: 'Amber Krowen — Close-Quarters Silhouette',
      img: 'assets/forza-profile.webp',
      caption: 'Lean, athletic lapine frame built for Shrike-era infiltration speed rather than heavy infantry attrition.'
    },
    {
      kicker: 'BASELINE CUTOUT',
      title: 'Normal Form — Lifetime Coloration',
      img: 'assets/forza-normal.webp',
      caption: 'As recalled by Rio Narro and seen in flashbacks from SAC 0031 at Tisiphone Tower before the Battle at Birch.'
    }
  ];

  const ARSENAL_TABS = {
    blades: {
      title: 'Himmel & Hölle · Paired Varunium Blades',
      tag: 'VARUNIUM STEEL // SŌYŌ-RYŪ',
      lead: 'A matched asymmetrical pair—one straight sword (<strong>Himmel</strong>) and one katana (<strong>Hölle</strong>)—forged from sacred <strong>Varunium Steel</strong> ore saturated by the Red Sun’s cosmic radiation.',
      bullets: [
        '<strong>Himmel (Straight Sword):</strong> Handles fluid maneuvering, momentum redirection, and seamless connective transitions.',
        '<strong>Hölle (Katana):</strong> Delivers heavy, committed cuts and decisive finishing blows with unmistakable internal orange luminescence.',
        '<strong>Provenance:</strong> Gifted to <strong>Sun Jin Kaisara</strong> upon ascending to Redken of the Nightfall Templar; temporarily donated to RD10-003 for replication R&amp;D, then stolen by Forza when he broke free.',
        '<strong>Sōyō-Ryū Lineage:</strong> An acrobatic “sword-dancing” combat art matching Kaisara’s own blade choreography; only Amos carries a comparable named-tier pair (his glow dark purple).'
      ],
      img: 'assets/forza-shadow.webp',
      figcaption: 'Shadow effigy of Forza wielding “Hölle”, radiating Varunium’s signature internal orange glow.',
      subsystems: [
        { name: 'Luminescence', desc: 'Contained orange “fuzzy” glow living inside the steel rather than casting harsh external glare.' },
        { name: 'Thermal / Relic Ties', desc: 'Raw ore irradiated by the Red Sun—literally Varuna’s wounded stellar power made material.' }
      ],
      quote: null
    },
    gotanenks: {
      title: 'Gotanenks Armor · Prototype Relic System',
      tag: 'RD10-003 DEVELOPMENT // NIGHTFALL ROOT',
      lead: 'Developed by <strong>Sun Jin Kaisara</strong> during the Bethany rebellion from obscured <strong>Nightfall Templar</strong> doctrine and refined under forced live trials at <strong>RD10-003</strong>—fitting Forza like a second skin because he trained in Kaisara’s own sword-dance style.',
      bullets: [
        '<strong>Tanuki Relic Shielding:</strong> Light-to-medium small-arms rounds ricochet off an invisible force barrier in “cascades of green sparks,” powered by irreplaceable fragments associated with <strong>Tanuki</strong>.',
        '<strong>Custody Timeline:</strong> Stolen by Forza during the RD10-003 escape; left behind when Flarion teleported him from Birch; salvaged by <strong>Rio Narro</strong> and personally returned on <strong>Eveny</strong>.',
        '<strong>Evolution:</strong> Heavily battered in the Tier finale, then repaired on Eveny and rebranded as Forza’s <strong>“Pangolin Armor”</strong> entering <em>RSR Pt. 2: Sunset</em>.'
      ],
      img: 'assets/forza-gotanenks.webp',
      figcaption: 'Gotanenks Armor in full hooded configuration—heavy ritual-tech plates layered under impact-buffering cloak & skirt wraps.',
      subsystems: [
        { name: '12 Hovering Dragon Fangs', desc: 'Thought-guided heavy darts under the skirt-armor leaving blue tracer streaks; multi-Fang control forces Forza to slow movement.' },
        { name: 'Spinal System', desc: 'Bare-against-fur vertebral harness wiring directly into the brainstem/neck via thin neural needles.' },
        { name: 'Wrist Knife Feeder', desc: 'Low-profile back-wrist mechanism snapping blades forward between Forza’s fingers when he flexes.' },
        { name: 'Secondary Blades', desc: 'Two forearm curved back-daggers (red gemstone grips) plus 6 rib-mounted Varunium Steel daggers.' }
      ],
      quote: '“A Dragon Fang, a flying heavy dart, unlatched from my hip with a sound like a cracking knuckle… I didn’t reach for it, didn’t aim, just wanted him down—and the thought alone sent it screaming after him.”'
    },
    rainru: {
      title: 'Rainru · Tanuki’s Anti-Corruption Failsafe',
      tag: 'RED MATTER VARUNIUM // SPOILER RECORD',
      lead: 'Forged in guilt by <strong>Tanuki</strong> out of Red Matter essence and prime Magnum Varunium after surviving Jethro’s corruption, <strong>Rainru</strong> is a containment-grade relic blade meant to sever parasitic darkness.',
      bullets: [
        '<strong>Severe Physiological Backlash:</strong> Even after shedding Jethro’s influence, Forza cannot grip Rainru without agonizing nerve strain—briefly flickering his fur back toward muted yellow before violently erupting blood across his mouth, nose, ears, and tear ducts.',
        '<strong>Station Collision:</strong> Unable to wield it reliably, Forza relies on Shiinx at the climax of <em>Sun Jin Station</em> to pierce both himself and Kiara simultaneously, burning away both Shards into a fused amalgam beast.',
        '<strong>Passing the Torch:</strong> Believing Flarion intended it for his daughter, Forza entrusts permanent custody of Rainru to <strong>Kiara Quall</strong> afterward.'
      ],
      img: 'assets/forza-bloodtiger.webp',
      figcaption: 'Rainru’s purifying light briefly stripped Forza’s crimson fur toward yellow for mere seconds before intense vascular backlash forced it back.',
      subsystems: [
        { name: 'Creator Forge', desc: 'Paired twin artifact alongside Delrain—built purely for cosmic-tier containment.' },
        { name: 'Shared Purge', desc: 'The only blade on Tier capable of permanently vaporizing regenerating Shard biomass.' }
      ],
      quote: null
    }
  };

  const RELATIONS = [
    {
      id: 'shiinx',
      name: 'Shiinx',
      role: 'Asuya Co. Commander & Anchor',
      group: 'ally',
      img: '../../assets/images/chars/bafa7b816c3e430186e5fb9d51b0c694.webp',
      tags: ['Asuya Co.', 'Bethian', 'Tier Cell', 'Partner'],
      surface: 'Forza’s present-day anchor, commander, and confidante on Tier. When Forza first arrived on Tier, he was a speechless, black-stained feral hunting machine—until meeting Shiinx caused him to tame down, the black stain oozing off his body to uncover his red-and-white coat. She hid him behind the alias <strong>“Liam”</strong>, though how he keeps control even away from her goes unexplained throughout Book 1.',
      deep: 'At the climax of <em>Sun Jin Station</em>, Shiinx acts decisively rather than passively—holding rifle cover against Kiara and physically driving <strong>Rainru</strong> through both Forza and Kiara at the collision point to sever the Shard. Afterward, she and Forza clash gently over duty vs. survival when Forza insists on faking the cell’s deaths to cut Ukatan out of comms. Later lore notes Shiinx raises Forza’s daughter Shina on Eveny and relentlessly hunts the echo-world mystery of “Siamese” 20 years on.'
    },
    {
      id: 'rio',
      name: 'Rio Narro',
      role: 'Extraction Vector & “Big Sister”',
      group: 'ally',
      img: '../../assets/images/chars/bebf79687f574d00b2af859f34375cea.webp',
      tags: ['Caistealian', 'Sniper / Trace', 'Rescuer'],
      surface: 'The marksman who pulled Forza out of Sun Jin captivity and helped him survive the aftermath. In early Tier chapters—long before Rio’s own POV appears—Forza describes her tenderly to Shiinx as having been <em>“like a big sister”</em> to him.',
      deep: 'Operating under an encoded top-clearance dispatch from Kaisara, Rio walked directly into <strong>RD10-003</strong>, saw what Professor Denim was doing to a drugged Forza, executed the lead researchers on the spot, and guided an injured Forza on foot back to her hometown of <strong>Birch</strong>. After the Battle at Birch separated them, Rio salvaged his Gotanenks Armor and returned it in person on Eveny.'
    },
    {
      id: 'kaisara',
      name: 'Sun Jin Kaisara',
      role: 'Shrike Mentor & Empress',
      group: 'handler',
      img: '../../assets/images/chars/ef59713fa8a8437293d87d031d0bc133.webp',
      tags: ['Sun Jin Empire', 'Shrike', 'Redken', 'Swords Owner'],
      surface: 'Forza’s former mentor inside the Systems Alliance <strong>Shrike</strong> program and the owner of the twin Varunium swords (<em>Himmel &amp; Hölle</em>) later forced onto him in Sun Jin R&amp;D. Present at the fateful <em>Tisiphone Tower</em> raid.',
      deep: 'For years Forza wrongly believed Kaisara abandoned or weaponized him—when in truth Kaisara ordered Ukatan in SAC 0038 to evacuate Forza safely to Bethany. Believing Ukatan’s lie that Forza had died caused her private SAC 0038 emotional breakdown. Once she learned Forza survived inside RD10-003, she secretly sent Rio Narro to break him out.'
    },
    {
      id: 'kiara',
      name: 'Kiara Quall',
      role: 'Fellow Bloodtiger & Part 1 Foil',
      group: 'cosmic',
      img: '../../assets/images/chars/7acae7724f394eb78149658948e2273d.webp',
      tags: ['Quallian', 'Shard-Bearer', 'Antagonist → Ally'],
      surface: 'An armored Quallian war-commander carrying the exact same Jethro-linked darkness. Following the universal Shard pattern, she snapped instantaneously into an obedient, rabid fighting machine upon infection—contrasting Forza’s mysterious Book 1 restraint.',
      deep: 'After slaying Chambers and Rafaya inside the Kovar freighter wreck, Kiara relentlessly stalks Forza to <em>Sun Jin Station</em>, demanding he unleash his Bloodtiger side. Following the Rainru purge—and Forza’s offer of forgiveness paired with the truth of her parentage (Flarion &amp; Majora)—Forza leaves Rainru in her hands and travels with her to Eveny, shifting Kiara toward protagonist status in <em>Pt. 2: Sunset</em>.'
    },
    {
      id: 'chambers',
      name: 'Chambers',
      role: 'Asuya Co. Recon Squadmate',
      group: 'ally',
      img: '../../assets/images/chars/1dab4d22cfbd4bfdadca82ea0b36f1c3.webp',
      tags: ['Asuya Co.', 'Reptile', 'BT Ch. 1–2'],
      surface: 'Forza’s sardonic, capable reptilian field teammate on Tier (“Bye boss”) and Rafaya’s partner. During the Kovar freighter salvage run, Forza repeatedly prioritizes locating Chambers when radio contact snaps dead—only to find his body inside the cargo hold.',
      deep: 'Chambers’ death and subsequent mutilation inside the freighter wreck serve as the brutal opening trigger exposing Tier to Kiara Quall’s hunt and shattering Asuya Co.’s covert security.'
    },
    {
      id: 'rafaya',
      name: 'Rafaya',
      role: 'Asuya Co. Field Operative',
      group: 'ally',
      img: '../../assets/images/chars/028d8975b0f2422c8de44ea47bf4a26e.webp',
      tags: ['Asuya Co.', 'Bethian-Feline', 'BT Ch. 1–2'],
      surface: 'A Bethian operator working covertly for the Systems Alliance out of disgust for Sun Jin rule on Bethany. Deployed with Forza and Chambers to the Kovar wreck, she is killed moments after reaching Chambers’ corpse despite Forza’s effort to pull her back.',
      deep: 'Her loss alongside Chambers leaves Forza isolated as the sole surviving witness of the initial Kovar ambush, forcing his wounded foot escape back across Tier.'
    },
    {
      id: 'ukatan',
      name: 'Ukatan',
      role: 'Alliance Intelligence & Shrike Overseer',
      group: 'handler',
      img: '../../assets/images/chars/4aef165d21c849db9ee77e1a3d994750.webp',
      tags: ['Systems Alliance', 'Shrike', 'Via Nox Cabal'],
      surface: 'Director for Defense Intelligence who took over Shrike command after Kaisara’s departure and oversees Asuya Co.’s covert intelligence pipeline on Tier.',
      deep: 'An ancient cosmic <strong>Elder Templar Dragon</strong> masquerading as a Silver Krowen prodigy. In November 0038—after Skithix flagged Forza as crucial to Jethro’s design—Ukatan ignored Kaisara’s extraction order, dispatched Forza solo into an active war theater to be ambushed, and falsely reported his death. By the end of Part 1, Forza convinces Shiinx to sever all contact with him.'
    },
    {
      id: 'skithix',
      name: 'Exarch Skithix',
      role: 'Ancient Cultist & Captor',
      group: 'cosmic',
      img: '../../assets/images/chars/b244aad555204394bc231aa6aa60195e.webp',
      tags: ['Exarch', 'Phase-Shifter', 'Codex Lucentium'],
      surface: 'A hulking, feather-clad ancient insectoid cultist whose robes and reality-phasing carapace mask patient, sadistic calculation.',
      deep: 'In SAC 0032 Skithix identified Forza as a linchpin in Jethro’s coming order. In November 0038 he personally ambushed, tortured, and subdued Forza—deflecting Forza’s blade with chitin armor—before delivering him straight into Caisteal’s black-site pipeline at RD10-003.'
    },
    {
      id: 'flarion',
      name: 'Flarion',
      role: 'True Host of Jethro',
      group: 'cosmic',
      img: '../../assets/images/chars/a092ca707dba420db77b983d830c3426.webp',
      tags: ['True Host', 'Eveny', 'Eveny Strike'],
      surface: 'The myth-scale demigod carrying Jethro’s central presence. Proximity to Flarion causes Forza’s Shard to spike with sudden panic and hallucinatory resonance.',
      deep: 'Flarion unexpectedly rescued Forza from Sun Jin tanks during the <strong>Battle at Birch</strong> by teleporting him out—but direct skin-to-skin contact during that warp unintentionally infected Forza. Five months later at the <strong>Second Battle of Eveny</strong>, Forza’s Shard reaction exposes Rainru’s hiding spot inside Bezekira, leading to Ezra’s obliteration.'
    },
    {
      id: 'jethro',
      name: 'Jethro',
      role: 'Lord of Sleep and Shadow',
      group: 'cosmic',
      img: '../../assets/images/chars/40439d9e2a2e4b068bf1626c09814caa.webp',
      tags: ['Parasite', 'Origin: Red Matter', 'Antagonist'],
      surface: 'The bodiless, parasitic intelligence whose Shards turn almost all infected minds into rabid, obedient fighting machines immediately. Inside Forza’s mind, it urges surrender with <em>“Go back to sleep.”</em>—yet how Forza resists total takeover away from Shiinx remains unexplained across Book 1.',
      deep: 'Born as a Red-born spirit that sheltered inside Tanuki eons ago, Jethro usually dominates every Shard-bearer on impact (only Majora’s infection crept in slowly while Flarion was suppressed). Why Forza’s will holds out is saved for later stories.'
    },
    {
      id: 'bezekira',
      name: 'Bezekira (“Bezzi”)',
      role: 'Neverborn Templar Sovereign',
      group: 'handler',
      img: '../../assets/images/chars/0228371b8e80468aa5b1b5614172dd52.webp',
      tags: ['Neverborn Templar', 'Eveny', 'Rainru Guardian'],
      surface: 'Leader of the Neverborn Templar on Eveny who shelters cosmic balance and safeguarded the artifact blade <em>Rainru</em> inside a dimensional void tied to her own body.',
      deep: 'After Flarion tore Rainru free during the Second Battle of Eveny, Eveny guards initially confined Forza on suspicion he acted as an unwitting Shard scout—until Bezekira cleared him, recognizing manipulation rather than treachery.'
    },
    {
      id: 'denim',
      name: 'Professor Denim',
      role: 'RD10-003 Chief Researcher',
      group: 'handler',
      img: '../../assets/images/chars/722322c0e56b4201a8af896db6e864a2.webp',
      tags: ['Sun Jin R&D', 'Caisteal', 'Deceased'],
      surface: 'Director of the Sun Jin weapons research facility RD10-003 on Caisteal where Forza was kept sedated, conditioned, and deployed in live combat trials.',
      deep: 'Denim oversaw the Gotanenks & Himmel/Hölle integration trials on a mind-controlled Forza until Rio Narro inspected the records on October 6, 0040, and killed him along with his senior staff.'
    }
  ];

  const TIMELINE_EVENTS = [
    {
      date: '9.17.0010',
      era: 'shrike',
      title: 'Birth on Amber Krowe',
      crimson: false,
      spoiler: false,
      desc: 'Forza Ninetails is born on the Systems Alliance capital world of Amber Krowe (recorded date SAC 9.17.10).',
      tags: ['Amber Krowe', 'Amber Krowen']
    },
    {
      date: '0031-07-01',
      era: 'shrike',
      title: 'Encounter at Tisiphone Tower',
      crimson: false,
      spoiler: false,
      desc: 'During a citywide Alliance manhunt on Amber Krowe, Forza fights alongside Shrike partner <strong>Sun Jin Kaisara</strong> up Tisiphone Tower to reach <strong>Tanuki</strong> before the orbital weapon <em>Longinus</em> fires—witnessing Tanuki’s cosmic sacrifice on the helipad.',
      tags: ['BT - Chapter 8', 'Illumination VIII', 'Amber Krowe']
    },
    {
      date: '~0032 SAC',
      era: 'shrike',
      title: 'Flagged in the Shadows',
      crimson: false,
      spoiler: true,
      desc: 'Cultist <strong>Exarch Skithix</strong> secretly visits intelligence rising-star <strong>Ukatan</strong>, marking Shrike operative Forza Ninetails as vital to Jethro’s future cosmic design.',
      tags: ['Skithix', 'Ukatan', 'Conspiracy']
    },
    {
      date: '11.0038 SAC',
      era: 'captivity',
      title: 'Ambush & Captivity at RD10-003',
      crimson: true,
      spoiler: true,
      desc: 'Dispatched solo by Ukatan into an active theater instead of being evacuated to Bethany, Forza is ambushed and tortured by Skithix, declared dead to Kaisara, and locked inside subarctic black-site <strong>RD10-003</strong> on Caisteal for two years of drugged Gotanenks &amp; Varunium trials.',
      tags: ['Caisteal', 'RD10-003', 'Professor Denim']
    },
    {
      date: '0040-10-06',
      era: 'captivity',
      title: 'The RD10-003 Incident',
      crimson: false,
      spoiler: true,
      desc: 'Using Kaisara’s emergency access, <strong>Rio Narro</strong> breaches RD10-003, kills Professor Denim, breaks Forza out—with Forza stealing <em>Himmel &amp; Hölle</em> and Gotanenks—and disappears with him into rural Caisteal.',
      tags: ['Escape', 'Rio Narro', 'Caisteal']
    },
    {
      date: '0040-10-20',
      era: 'captivity',
      title: 'Battle at Birch & Shard Infection',
      crimson: true,
      spoiler: true,
      desc: 'Sun Jin armor traps Rio and Forza in Birch. <strong>Flarion</strong> intervenes to teleport Forza off-world to Tier, inadvertently transferring a <strong>Shard of Jethro</strong> through contact—first revealing Forza’s crimson-and-white fur shift as he vanishes.',
      tags: ['Birch', 'Flarion', 'Red-White Shift']
    },
    {
      date: 'Late 0040',
      era: 'tier',
      title: 'Tier Arrival: Black-Stained Beast → Shedding Before Shiinx',
      crimson: true,
      spoiler: false,
      desc: 'Arriving on Tier just like other Shard-infected victims—a speechless, black-stained wild hunting monster—Forza slaughters a mountain outpost until meeting <strong>Shiinx</strong>, when he calms enough for the living black stain to ooze off his body and uncover his red-and-white coat.',
      tags: ['Tier', 'Shiinx', 'Shedding']
    },
    {
      date: '0041-02-27 / 28',
      era: 'tier',
      title: 'Crash Site Investigation (Kovar Ambush)',
      crimson: true,
      spoiler: false,
      desc: 'Operating under cover alias <strong>“Liam”</strong> in Asuya Co. on Tier, Forza leads Chambers and Rafaya into a downed Sun Jin freighter—losing both squadmates to <strong>Kiara Quall</strong> and confronting another Bloodtiger openly for the first time.',
      tags: ['BT Ch. 1–3', 'Tier', 'Kiara Quall']
    },
    {
      date: '0041-03-09',
      era: 'tier',
      title: 'Second Battle of Eveny (Flarion)',
      crimson: true,
      spoiler: true,
      desc: 'Inside Sanctus on Eveny, Forza’s Shard reacts violently to Flarion’s approach—exposing <em>Rainru</em> inside Bezekira. Flarion seizes the sword, destroys Ezra, and takes Akima while a mysterious armored green dragon shields Forza with its wings.',
      tags: ['Eveny', 'Sanctus', 'Green Dragon']
    },
    {
      date: '0041-03-10',
      era: 'tier',
      title: 'Confrontation at Sun Jin Station',
      crimson: true,
      spoiler: true,
      desc: 'Donning full Gotanenks Armor, Forza duels Kiara across Sun Jin Station. After one nightmare lapse, he cooperates with <strong>Shiinx</strong> to purge both Shards via <em>Rainru</em>, leaves the relic with Kiara, and fakes Asuya cell’s demise to vanish from Ukatan’s grid.',
      tags: ['Part 1 Climax', 'Rainru Purge', 'Tier']
    }
  ];

  const CHAPTERS = [
    {
      id: '3dba3313743280b4929fcead6aee2d98',
      title: 'Prologue - The Bore',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Prologue',
      seq: 0,
      chrono: 1,
      date: '0030-09-17',
      isPov: false,
      img: '../../assets/images/bt-00.webp',
      url: 'https://redsunrising.notion.site/3dba3313743280b4929fcead6aee2d98'
    },
    {
      id: '368a33137432808694c8d93734960a7f',
      title: 'BT - Chapter 1',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 1',
      seq: 1,
      chrono: 6,
      date: '0041-02-27',
      isPov: true,
      img: '../../assets/images/bt-01.webp',
      url: 'https://redsunrising.notion.site/368a33137432808694c8d93734960a7f'
    },
    {
      id: '368a331374328073a6baf89757cccdf4',
      title: 'BT - Chapter 2',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 2',
      seq: 2,
      chrono: 7,
      date: '0041-02-28',
      isPov: true,
      img: '../../assets/images/bt-02.webp',
      url: 'https://redsunrising.notion.site/368a331374328073a6baf89757cccdf4'
    },
    {
      id: '368a3313743280c4a114e9a73d42902a',
      title: 'BT - Chapter 3',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 3',
      seq: 3,
      chrono: 8,
      date: '0041-02-28',
      isPov: true,
      img: '../../assets/images/bt-03.webp',
      url: 'https://redsunrising.notion.site/368a3313743280c4a114e9a73d42902a'
    },
    {
      id: '368a33137432800dbeabc0e978394dec',
      title: 'BT - Chapter 5',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 5',
      seq: 5,
      chrono: 5,
      date: '0040-09-15',
      isPov: false,
      img: '../../assets/images/bt-05.webp',
      url: 'https://redsunrising.notion.site/368a33137432800dbeabc0e978394dec'
    },
    {
      id: '36ba3313743280259795ef00d09b1ff0',
      title: 'BT - Chapter 6',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 6',
      seq: 6,
      chrono: 9,
      date: '0041-02-28',
      isPov: true,
      img: '../../assets/images/bt-06.webp',
      url: 'https://redsunrising.notion.site/36ba3313743280259795ef00d09b1ff0'
    },
    {
      id: '372a331374328084a9c3ee4e191288fe',
      title: 'BT - Chapter 7',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 7',
      seq: 7,
      chrono: 10,
      date: '0041-02-28',
      isPov: true,
      img: '../../assets/images/bt-07.webp',
      url: 'https://redsunrising.notion.site/372a331374328084a9c3ee4e191288fe'
    },
    {
      id: '373a3313743280648563d8216d7039eb',
      title: 'BT - Chapter 8',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 8',
      seq: 8,
      chrono: 3,
      date: '0031-07-01',
      isPov: true,
      img: '../../assets/images/bt-08.webp',
      url: 'https://redsunrising.notion.site/373a3313743280648563d8216d7039eb'
    },
    {
      id: '378a3313743280cf8bd2d8e0074051bc',
      title: 'BT - Chapter 9',
      story: 'RSR - Bloodtiger',
      category: 'main',
      label: 'Ch. 9',
      seq: 9,
      chrono: 11,
      date: '0041-03-01',
      isPov: true,
      img: '../../assets/images/bt-09.webp',
      url: 'https://redsunrising.notion.site/378a3313743280cf8bd2d8e0074051bc'
    },
    {
      id: '3daa331374328021a581c76e9f6935bc',
      title: 'Illumination III - The Bore',
      story: 'Codex Lucentium',
      category: 'codex',
      label: 'Lum. III',
      seq: 13,
      chrono: 2,
      date: '0030-09-17',
      isPov: false,
      img: '../../assets/images/cl/3daa331374328021a581c76e9f6935bc.webp',
      url: 'https://redsunrising.notion.site/3daa331374328021a581c76e9f6935bc'
    },
    {
      id: '372a331374328003a585e8d2fbc75fc3',
      title: 'Illumination VIII - The Tower',
      story: 'Codex Lucentium',
      category: 'codex',
      label: 'Lum. VIII',
      seq: 18,
      chrono: 4,
      date: '0031-07-01',
      isPov: true,
      img: '../../assets/images/cl/372a331374328003a585e8d2fbc75fc3.webp',
      url: 'https://redsunrising.notion.site/372a331374328003a585e8d2fbc75fc3'
    },
    {
      id: '36aa33137432801fb810d6bef5d3d690',
      title: 'Shiinx POV',
      story: 'Short Side Stories',
      category: 'codex',
      label: 'Side #2',
      seq: 20,
      chrono: 12,
      date: null,
      isPov: false,
      img: null,
      url: 'https://redsunrising.notion.site/36aa33137432801fb810d6bef5d3d690'
    },
    {
      id: '3daa33137432801ea498e91447fd5bc8',
      title: 'Illumination II - // UNDECIPHERED //',
      story: 'Codex Lucentium',
      category: 'codex',
      label: 'Lum. II',
      seq: 12,
      chrono: 98,
      date: null,
      isPov: false,
      img: '../../assets/images/cl/3daa33137432801ea498e91447fd5bc8.webp',
      url: 'https://redsunrising.notion.site/3daa33137432801ea498e91447fd5bc8'
    },
    {
      id: '3daa3313743280ffa7f3e20e96dc0ab7',
      title: 'Illumination V - // UNDECIPHERED //',
      story: 'Codex Lucentium',
      category: 'codex',
      label: 'Lum. V',
      seq: 15,
      chrono: 99,
      date: null,
      isPov: false,
      img: '../../assets/images/cl/3daa3313743280ffa7f3e20e96dc0ab7.webp',
      url: 'https://redsunrising.notion.site/3daa3313743280ffa7f3e20e96dc0ab7'
    }
  ];

  const state = {
    form: 'normal',
    loreUnlocked: false,
    weapon: 'blades',
    relFilter: 'all',
    selectedRelId: 'shiinx',
    era: 'all',
    chFilter: 'all',
    chSort: 'story',
    galleryIdx: 0
  };

  // Elements
  const clearanceToggleBtn = document.getElementById('clearanceToggleBtn');
  const heroSpoilerPill = document.getElementById('heroSpoilerPill');
  const heroPortraitImg = document.getElementById('heroPortraitImg');
  const formHudTag = document.getElementById('formHudTag');
  const heroFormTitle = document.getElementById('heroFormTitle');
  const heroFormDesc = document.getElementById('heroFormDesc');
  const expandPortraitBtn = document.getElementById('expandPortraitBtn');
  const furCompareStage = document.getElementById('furCompareStage');
  const furCompareRange = document.getElementById('furCompareRange');
  const arsenalPanel = document.getElementById('arsenalPanel');
  const relationGrid = document.getElementById('relationGrid');
  const relationInspector = document.getElementById('relationInspector');
  const timelineTrack = document.getElementById('timelineTrack');
  const appearancesGrid = document.getElementById('appearancesGrid');

  const spoilerModalBackdrop = document.getElementById('spoilerModalBackdrop');
  const spoilerConfirmBtn = document.getElementById('spoilerConfirmBtn');
  const spoilerCancelBtn = document.getElementById('spoilerCancelBtn');
  const spoilerCancelX = document.getElementById('spoilerCancelX');

  const galleryModalBackdrop = document.getElementById('galleryModalBackdrop');
  const galleryModalKicker = document.getElementById('galleryModalKicker');
  const galleryModalTitle = document.getElementById('galleryModalTitle');
  const galleryModalImg = document.getElementById('galleryModalImg');
  const galleryModalCaption = document.getElementById('galleryModalCaption');
  const galleryCloseBtn = document.getElementById('galleryCloseBtn');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');

  function setForm(formKey) {
    const cfg = FORM_STATES[formKey];
    if (!cfg) return;
    state.form = formKey;
    document.body.dataset.themeForm = formKey;

    heroPortraitImg.style.opacity = '0.2';
    setTimeout(() => {
      heroPortraitImg.src = cfg.img;
      heroPortraitImg.alt = cfg.alt;
      heroPortraitImg.classList.toggle('is-rounded', cfg.rounded);
      heroPortraitImg.style.opacity = '1';
    }, 100);

    formHudTag.textContent = cfg.hud;
    heroFormTitle.textContent = cfg.title;
    heroFormDesc.textContent = cfg.desc;

    document.querySelectorAll('.form-btn').forEach((btn) => {
      const active = btn.dataset.form === formKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function setSplit(val) {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    furCompareStage.style.setProperty('--split', `${clamped}%`);
    furCompareRange.value = clamped;
    document.querySelectorAll('.compare-presets .chip-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.compare) === clamped);
    });
  }

  function syncClearanceUI() {
    document.body.classList.toggle('lore-unlocked', state.loreUnlocked);
    clearanceToggleBtn.classList.toggle('is-unlocked', state.loreUnlocked);
    clearanceToggleBtn.setAttribute('aria-pressed', String(state.loreUnlocked));
    clearanceToggleBtn.querySelector('.clearance-icon').textContent = state.loreUnlocked ? '🔓' : '🛡️';
    clearanceToggleBtn.querySelector('.clearance-label').textContent = state.loreUnlocked
      ? 'Full Bt.1 Lore'
      : 'Spoiler-Free';

    heroSpoilerPill.className = state.loreUnlocked ? 'pill pill-spoiler' : 'pill pill-safe';
    heroSpoilerPill.textContent = state.loreUnlocked ? '🔓 Part 1 Spoilers Unlocked' : '✅ Spoiler-Free File';

    renderArsenal();
    renderRelationInspector();
    renderTimeline();
  }

  function openSpoilerModal() {
    spoilerModalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeSpoilerModal() {
    spoilerModalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function requestSpoilerUnlock(triggerEl) {
    if (state.loreUnlocked) return true;
    if (triggerEl) {
      triggerEl.classList.remove('shake');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('shake');
    }
    openSpoilerModal();
    return false;
  }

  function renderArsenal() {
    const data = ARSENAL_TABS[state.weapon];
    if (!data) return;

    document.querySelectorAll('.arsenal-tab').forEach((tab) => {
      const active = tab.dataset.weapon === state.weapon;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      if (tab.dataset.weapon === 'rainru') {
        tab.textContent = state.loreUnlocked ? '🗡️ Rainru Constraint' : '🔒 Rainru Constraint';
      }
    });

    const subsystemsHtml = data.subsystems
      .map((s) => `<div class="subsystem-item"><strong>${s.name}</strong><span>${s.desc}</span></div>`)
      .join('');

    const quoteHtml = data.quote ? `<blockquote class="quote-block">${data.quote}</blockquote>` : '';

    arsenalPanel.innerHTML = `
      <div class="weapon-layout">
        <div>
          <span class="mono-label accent-amber">${data.tag}</span>
          <h3 style="margin-top:6px;">${data.title}</h3>
          <p>${data.lead}</p>
          <ul class="detail-list">
            ${data.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
          <div class="subsystems-grid">${subsystemsHtml}</div>
          ${quoteHtml}
        </div>
        <figure class="weapon-art" style="margin:0;">
          <img src="${data.img}" alt="${data.title}" />
          <figcaption>${data.figcaption}</figcaption>
        </figure>
      </div>
    `;
  }

  function renderRelations() {
    const list = state.relFilter === 'all'
      ? RELATIONS
      : RELATIONS.filter((r) => r.group === state.relFilter);

    if (!list.some((r) => r.id === state.selectedRelId) && list.length) {
      state.selectedRelId = list[0].id;
    }

    relationGrid.innerHTML = list.map((rel) => `
      <button class="relation-card ${rel.id === state.selectedRelId ? 'is-selected' : ''}" type="button" data-rel-id="${rel.id}">
        <img src="${rel.img}" alt="${rel.name}" />
        <div class="relation-card-meta">
          <strong>${rel.name}</strong>
          <span>${rel.role}</span>
        </div>
      </button>
    `).join('');

    relationGrid.querySelectorAll('.relation-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedRelId = card.dataset.relId;
        renderRelations();
        renderRelationInspector();
      });
    });

    renderRelationInspector();
  }

  function renderRelationInspector() {
    const rel = RELATIONS.find((r) => r.id === state.selectedRelId) || RELATIONS[0];
    if (!rel) return;

    const deepBlock = state.loreUnlocked
      ? `<div class="inspector-deep"><strong>🔓 Deep Canon Tie:</strong> ${rel.deep}</div>`
      : `<div class="inspector-locked-hint">
          <span>🔒 Full Bloodtiger relationship twist redacted in Spoiler-Free mode.</span>
          <button class="btn-unlock-inline" id="relUnlockBtn" type="button">Unlock</button>
        </div>`;

    relationInspector.innerHTML = `
      <img class="inspector-portrait" src="${rel.img}" alt="${rel.name}" />
      <div>
        <div class="inspector-head">
          <h3>${rel.name}</h3>
          <span class="pill pill-amber">${rel.role}</span>
        </div>
        <div style="margin-bottom:8px;">
          ${rel.tags.map((t) => `<span class="tag-mini">${t}</span>`).join('')}
        </div>
        <p style="margin:0;">${rel.surface}</p>
        ${deepBlock}
      </div>
    `;

    const relUnlockBtn = document.getElementById('relUnlockBtn');
    if (relUnlockBtn) {
      relUnlockBtn.addEventListener('click', () => requestSpoilerUnlock(relUnlockBtn));
    }
  }

  function renderTimeline() {
    const items = state.era === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.era === state.era);

    timelineTrack.innerHTML = items.map((ev) => {
      const hiddenSpoiler = ev.spoiler && !state.loreUnlocked;
      const bodyCopy = hiddenSpoiler
        ? `<em>🔒 Event summary classified under Spoiler-Free mode.</em> <button class="chip-btn timeline-unlock-btn" type="button" style="margin-left:6px;">Unlock Details</button>`
        : ev.desc;

      return `
        <li class="timeline-node ${ev.crimson ? 'is-crimson' : ''}">
          <div class="timeline-top">
            <span class="timeline-date">${ev.date}</span>
            <h4>${ev.title}</h4>
          </div>
          <p>${bodyCopy}</p>
          <div class="timeline-tags">
            ${ev.tags.map((t) => `<span class="tag-mini">${t}</span>`).join('')}
          </div>
        </li>
      `;
    }).join('');

    timelineTrack.querySelectorAll('.timeline-unlock-btn').forEach((btn) => {
      btn.addEventListener('click', () => requestSpoilerUnlock(btn));
    });
  }

  function renderChapters() {
    let list = CHAPTERS.slice();
    if (state.chFilter === 'pov') {
      list = list.filter((c) => c.isPov);
    } else if (state.chFilter === 'codex') {
      list = list.filter((c) => c.category === 'codex');
    }

    list.sort((a, b) => state.chSort === 'chrono' ? a.chrono - b.chrono : a.seq - b.seq);

    appearancesGrid.innerHTML = list.map((ch) => {
      const thumb = ch.img
        ? `<img src="${ch.img}" alt="${ch.title}" />`
        : `<div class="chapter-thumb-placeholder">PROSE ENTRY // NO THUMBNAIL</div>`;

      return `
        <a class="chapter-card" href="${ch.url}" target="_blank" rel="noopener noreferrer">
          <div class="chapter-thumb">
            ${thumb}
            <span class="chapter-badge-float">${ch.label}</span>
            ${ch.isPov ? '<span class="chapter-pov-float">FORZA POV</span>' : ''}
          </div>
          <div class="chapter-body">
            <span class="chapter-story">${ch.story}</span>
            <h4>${ch.title}</h4>
            <div class="chapter-meta-row">
              <span>${ch.date ? `SAC ${ch.date}` : 'Date TBD'}</span>
              <span>Read on Notion ↗</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  function openGallery(idx) {
    state.galleryIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[state.galleryIdx];
    galleryModalKicker.textContent = `${item.kicker} · ${state.galleryIdx + 1} / ${GALLERY_ITEMS.length}`;
    galleryModalTitle.textContent = item.title;
    galleryModalImg.src = item.img;
    galleryModalImg.alt = item.title;
    galleryModalCaption.textContent = item.caption;
    galleryModalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeGallery() {
    galleryModalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
  }

  // Event Wiring
  document.querySelectorAll('.form-btn').forEach((btn) => {
    btn.addEventListener('click', () => setForm(btn.dataset.form));
  });

  expandPortraitBtn.addEventListener('click', () => {
    const cfg = FORM_STATES[state.form];
    openGallery(cfg ? cfg.galleryIdx : 0);
  });

  furCompareRange.addEventListener('input', (e) => setSplit(e.target.value));
  document.querySelectorAll('.compare-presets .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => setSplit(btn.dataset.compare));
  });

  clearanceToggleBtn.addEventListener('click', () => {
    if (state.loreUnlocked) {
      state.loreUnlocked = false;
      if (state.weapon === 'rainru') state.weapon = 'blades';
      syncClearanceUI();
    } else {
      state.pendingWeapon = null;
      openSpoilerModal();
    }
  });

  document.querySelectorAll('.btn-unlock-inline').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pendingWeapon = null;
      requestSpoilerUnlock(btn);
    });
  });

  spoilerConfirmBtn.addEventListener('click', () => {
    state.loreUnlocked = true;
    if (state.pendingWeapon) {
      state.weapon = state.pendingWeapon;
      state.pendingWeapon = null;
    }
    closeSpoilerModal();
    syncClearanceUI();
  });
  spoilerCancelBtn.addEventListener('click', () => {
    state.pendingWeapon = null;
    closeSpoilerModal();
  });
  spoilerCancelX.addEventListener('click', () => {
    state.pendingWeapon = null;
    closeSpoilerModal();
  });
  spoilerModalBackdrop.addEventListener('click', (e) => {
    if (e.target === spoilerModalBackdrop) {
      state.pendingWeapon = null;
      closeSpoilerModal();
    }
  });

  document.querySelectorAll('.arsenal-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.weapon;
      if (target === 'rainru' && !state.loreUnlocked) {
        state.pendingWeapon = 'rainru';
        requestSpoilerUnlock(tab);
        return;
      }
      state.weapon = target;
      renderArsenal();
    });
  });

  document.querySelectorAll('[data-rel-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.relFilter = pill.dataset.relFilter;
      document.querySelectorAll('[data-rel-filter]').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderRelations();
    });
  });

  document.querySelectorAll('[data-era]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.era = pill.dataset.era;
      document.querySelectorAll('[data-era]').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderTimeline();
    });
  });

  document.querySelectorAll('[data-ch-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.chFilter = pill.dataset.chFilter;
      document.querySelectorAll('[data-ch-filter]').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderChapters();
    });
  });

  document.querySelectorAll('[data-ch-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chSort = btn.dataset.chSort;
      document.querySelectorAll('[data-ch-sort]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderChapters();
    });
  });

  document.querySelectorAll('.gallery-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => openGallery(Number(thumb.dataset.gallery)));
  });

  galleryPrevBtn.addEventListener('click', () => openGallery(state.galleryIdx - 1));
  galleryNextBtn.addEventListener('click', () => openGallery(state.galleryIdx + 1));
  galleryCloseBtn.addEventListener('click', closeGallery);
  galleryModalBackdrop.addEventListener('click', (e) => {
    if (e.target === galleryModalBackdrop) closeGallery();
  });

  document.querySelectorAll('.quick-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.quick-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!spoilerModalBackdrop.hidden) closeSpoilerModal();
      if (!galleryModalBackdrop.hidden) closeGallery();
    } else if (!galleryModalBackdrop.hidden) {
      if (e.key === 'ArrowLeft') openGallery(state.galleryIdx - 1);
      if (e.key === 'ArrowRight') openGallery(state.galleryIdx + 1);
    }
  });

  // Initial Render
  setForm('normal');
  setSplit(50);
  renderArsenal();
  renderRelations();
  renderTimeline();
  renderChapters();
})();
