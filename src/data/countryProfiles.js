function field(value, url) {
  return url ? { value, url } : { value };
}

export const PROFILES = {

  'United States': {
    overview: 'The United States maintains the largest defence budget in the world and a full nuclear triad, with sustained power projection capability across all domains. Its forces total about 1.34 million active personnel, 2,865 fighters and 221 naval vessels (IISS Military Balance 2026), and is a party to the 2026 war with Iran. Willingness to fight is 37%, among the lowest of the nuclear-armed states in the index.',
    manpower: {
      active_personnel: field('1,340,150 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('2,640 (IISS Military Balance 2026)') },
    airpower: { fighters: field('2,865 (IISS Military Balance 2026)') },
    naval: { total_assets: field('221 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(true),
    },
    combat: {
      major_wars: field('War with Iran (2026–) (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Extraction of Venezuela president (2025), War with Iran (2025) (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$921 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('37% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Russia': {
    overview: 'Russia fields one of the world\'s two largest nuclear arsenals and a wartime-expanded military, its equipment base heavily depleted and reconstituted through the war in Ukraine. Its forces total about 1.26 million active personnel, 3,630 main battle tanks and 773 fighters, with a 2025 defence budget of about $161 billion (IISS Military Balance 2026). It has been at war with Ukraine since 2022 and is also engaged in Syria and Africa.',
    manpower: {
      active_personnel: field('1,264,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('3,630 (IISS Military Balance 2026)') },
    airpower: { fighters: field('773 (IISS Military Balance 2026)') },
    naval: { total_assets: field('194 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(true),
    },
    combat: {
      major_wars: field('War with Ukraine (2022–) (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Military engagement in Syria and Africa via Wagner/Africa Corps (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$161 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('32% (Gallup International 2023)', 'https://www.gallup-international.com/survey-results-and-news/survey-result/fewer-people-are-willing-to-fight-for-their-country-compared-to-ten-years-ago'),
    },
  },

  'China': {
    overview: 'China operates the world\'s largest navy by hull count and is undergoing rapid nuclear and conventional force modernisation, with defence spending the second-highest globally. It has the largest active force in the index at 2.04 million personnel, with 313 naval vessels and 4,700 main battle tanks, on an official 2025 defence budget of about $251 billion (IISS Military Balance 2026). Its call-up system operates under the Military Service Law, although most recruits are volunteers.',
    manpower: {
      active_personnel: field('2,035,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('4,700 (IISS Military Balance 2026)') },
    airpower: { fighters: field('1,912 (IISS Military Balance 2026)') },
    naval: { total_assets: field('313 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(true),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$251 billion, 2025 official budget (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('88.6% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Israel': {
    overview: 'Israel fields a highly advanced, combat-experienced military with an undeclared but independently documented nuclear arsenal (SIPRI Yearbook) and one of the world\'s most battle-tested air defence systems. Its forces total about 169,500 active personnel, 400 main battle tanks and 316 fighters, with a 2025 defence budget of about $39.7 billion (IISS Military Balance 2026). Service is compulsory for both men and women, and the country has been at war in Gaza since 2023.',
    manpower: {
      active_personnel: field('169,500 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('400 (IISS Military Balance 2026)') },
    airpower: { fighters: field('316 (IISS Military Balance 2026)') },
    naval: { total_assets: field('14 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('War in Gaza (2023–) (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Conflict with Hezbollah/Lebanon (2024–2025), strikes on Iran (2025) (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$39.7 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('66% (WIN/Gallup International 2014)', 'https://gallup.com.pk/bb_old_site/Polls/180315.pdf'),
    },
  },

  'Ukraine': {
    overview: 'Ukraine sustains the highest military spending burden as a share of GDP in the world, fighting a large-scale war while rapidly developing indigenous drone warfare capability. Its forces total about 677,000 active personnel and 1,323 main battle tanks, with a 2025 defence budget of about $44.4 billion (IISS Military Balance 2026). It has been at war with Russia since 2022, mobilises men under martial law, and shares the top drone score in the index with Russia (10 out of 10).',
    manpower: {
      active_personnel: field('~677,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('1,323 (IISS Military Balance 2026)') },
    airpower: { fighters: field('77 (IISS Military Balance 2026)') },
    naval: { total_assets: field('5 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('War with Russia (2022–) (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Incursion into Kursk Oblast, Russia (2024–2025) (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$44.4 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('62% (Gallup International 2023)', 'https://www.gallup-international.com/survey-results-and-news/survey-result/fewer-people-are-willing-to-fight-for-their-country-compared-to-ten-years-ago'),
    },
  },

  'India': {
    overview: 'India fields the world\'s second-largest active military and a growing nuclear arsenal, with one of the six largest defence budgets globally and an increasingly indigenous procurement base. Its forces total about 1.5 million active personnel, 3,750 main battle tanks and 64 naval vessels, with a 2025 defence budget of about $78.3 billion (IISS Military Balance 2026). It holds a nuclear triad, and had a military clash with Pakistan in May 2025.',
    manpower: {
      active_personnel: field('1,500,700 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('3,750 (IISS Military Balance 2026)') },
    airpower: { fighters: field('471 (IISS Military Balance 2026)') },
    naval: { total_assets: field('64 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(true),
    },
    combat: {
      major_wars: field('None classified as major war in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('India–Pakistan military clash (May 2025) (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$78.3 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('68.9% (World Values Survey 2023)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

   'United Kingdom': {
    overview: 'The United Kingdom maintains a nuclear-armed, NATO-integrated military centred on its Continuous At-Sea Deterrent, with defence spending of about 2.3% of GDP and rising. Its forces total about 141,000 active personnel, 213 main battle tanks and 151 fighters, with a 2025 defence budget of about $94.3 billion (IISS Military Balance 2026). Its recent combat has been limited to strikes on Houthi targets in Yemen and air-defence support to Saudi Arabia.',
    manpower: {
      active_personnel: field('141,350 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('213 (IISS Military Balance 2026)') },
    airpower: { fighters: field('151 (IISS Military Balance 2026)') },
    naval: { total_assets: field('34 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Strikes on Houthi targets in Yemen (2024–2025), air-defence support to Saudi Arabia (2026) (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$94.3 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('42% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'France': {
    overview: 'France fields an independent nuclear deterrent delivered by submarines and aircraft, and the most complete sovereign defence industrial base in Europe, spanning nuclear propulsion, carriers, and strategic missiles. Its forces total about 204,000 active personnel, 226 fighters and 51 naval vessels, with a 2025 defence budget of about $70.0 billion (IISS Military Balance 2026). It took part in air-defence and naval operations during the 2026 Iran war.',
    manpower: {
      active_personnel: field('203,900 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('200 (IISS Military Balance 2026)') },
    airpower: { fighters: field('226 (IISS Military Balance 2026)') },
    naval: { total_assets: field('51 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Air-defence and naval operations in the 2026 Iran war (French Ministry of Armed Forces; press reporting 2026)'),
    },
    budget: {
      annual_usd: field('$70.0 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('42% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Germany': {
    overview: 'Germany fields the heaviest armoured force in Western Europe and the region\'s largest defence budget, but does not possess nuclear weapons of its own. Its forces total about 185,000 active personnel and 313 main battle tanks, with a 2025 defence budget of about $107 billion (IISS Military Balance 2026). Military service remains voluntary and willingness to fight is low (27%).',
    manpower: {
      active_personnel: field('185,350 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('313 (IISS Military Balance 2026)') },
    airpower: { fighters: field('138 (IISS Military Balance 2026)') },
    naval: { total_assets: field('34 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$107 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('27% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

    'Japan': {
    overview: 'Japan operates a constitutionally constrained but highly modern self-defence force, non-nuclear, with rising defence spending amid regional tensions with China and North Korea. Its forces total about 247,000 active personnel, 340 fighters and 102 naval vessels, with a 2025 defence budget of about $58.9 billion (IISS Military Balance 2026). Willingness to fight is the lowest in the index (13.2%).',
    manpower: {
      active_personnel: field('247,150 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('347 (IISS Military Balance 2026)') },
    airpower: { fighters: field('340 (IISS Military Balance 2026)') },
    naval: { total_assets: field('102 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$58.9 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('13.2% (World Values Survey 2019)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'South Korea': {
    overview: 'South Korea fields one of Asia\'s most capable and heavily armed militaries, shaped by the unresolved armistice with North Korea and a rapidly growing indigenous defence industry. Its forces total about 450,000 active personnel, 2,210 main battle tanks and 426 fighters, with a 2025 defence budget of about $43.8 billion (IISS Military Balance 2026). Military service is mandatory.',
    manpower: {
      active_personnel: field('450,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('2,210 (IISS Military Balance 2026)') },
    airpower: { fighters: field('426 (IISS Military Balance 2026)') },
    naval: { total_assets: field('77 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$43.8 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('67.4% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Turkiye': {
    overview: 'Turkiye fields NATO\'s second-largest standing army and a rapidly expanding domestic defence industry, including the amphibious assault ship TCG Anadolu, adapted for drone operations. Its forces total about 355,000 active personnel, 2,381 main battle tanks and 293 fighters, with a 2025 defence budget of about $21.5 billion (IISS Military Balance 2026). Willingness to fight is the highest of any NATO state surveyed (88%), and military service is mandatory.',
    manpower: {
      active_personnel: field('355,200 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('2,381 (IISS Military Balance 2026)') },
    airpower: { fighters: field('293 (IISS Military Balance 2026)') },
    naval: { total_assets: field('56 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None formally classified as inter-state major war in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Operations against the PKK, northern Syria and Iraq (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$21.5 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('88% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

   'Pakistan': {
    overview: 'Pakistan fields a large conventional force backed by a confirmed nuclear arsenal and among the highest societal willingness to fight recorded globally. Its forces total about 660,000 active personnel, 2,577 main battle tanks and 375 fighters, with a 2025 defence budget of about $10.0 billion (IISS Military Balance 2026). It has been engaged in war-level fighting on the Afghan border since October 2025.',
    manpower: {
      active_personnel: field('660,000 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('2,577 (IISS Military Balance 2026)') },
    airpower: { fighters: field('375 (IISS Military Balance 2026)') },
    naval: { total_assets: field('27 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('War-level fighting on the Afghan border and against anti-state insurgents (October 2025–) (Uppsala Conflict Data Program 2026; UN and Pakistani security-monitor reporting)'),
      minor_wars: field('India–Pakistan military clash (May 2025) (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$10.0 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('85.9% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'North Korea': {
    overview: 'North Korea fields one of the world\'s largest standing militaries by personnel and an advancing nuclear weapons capability, though its economic and technological base severely limits modern equipment quality. Its forces total about 1.28 million active personnel, 3,500 main battle tanks and 113 naval vessels (IISS Military Balance 2026). It has no official or IISS defence budget figure, no nuclear triad, and has deployed troops in support of Russia in Ukraine since October 2024.',
    manpower: {
      active_personnel: field('1,280,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('3,500 (IISS Military Balance 2026)') },
    airpower: { fighters: field('431 (IISS Military Balance 2026)') },
    naval: { total_assets: field('113 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(true),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None formally classified in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Troop deployment supporting Russia in Ukraine (since October 2024), scored as a supporting party'),
    },
    budget: {
      annual_usd: field('No official or IISS figure exists (IISS Military Balance 2026: definitive defence economic data not available). Roughly $4 billion at market exchange rates is our own estimate.'),
    },
    willingness: {
      note: field('50% (placeholder, V-Dem closed autocracy default; no independent survey data exists for North Korea)'),
    },
  },

  'Italy': {
    overview: 'Italy fields a balanced NATO-integrated military with an aircraft carrier, an F-35B-capable assault ship and deep involvement in Mediterranean and European defence programmes, though it hosts rather than owns nuclear weapons. Its forces total about 160,000 active personnel, 138 fighters and 35 naval vessels, with a 2025 defence budget of about $40.1 billion (IISS Military Balance 2026). Willingness to fight is tied for the lowest in the NATO survey (25%).',
    manpower: {
      active_personnel: field('160,400 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('150 (IISS Military Balance 2026)') },
    airpower: { fighters: field('138 (IISS Military Balance 2026)') },
    naval: { total_assets: field('35 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$40.1 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('25% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Brazil': {
    overview: 'Brazil fields Latin America\'s largest military, with a growing indigenous defence industry centred on the ongoing PROSUB nuclear submarine programme. Its forces total about 374,500 active personnel, 292 main battle tanks and 71 fighters, with a 2025 defence budget of about $24.3 billion (IISS Military Balance 2026). It has had no armed conflict in the past five years, and enlistment is mandatory for men turning 18.',
    manpower: {
      active_personnel: field('374,500 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('292 (IISS Military Balance 2026)') },
    airpower: { fighters: field('71 (IISS Military Balance 2026)') },
    naval: { total_assets: field('18 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$24.3 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('43.9% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Indonesia': {
    overview: 'Indonesia fields Southeast Asia\'s largest navy by vessel count and maintains a non-aligned defence posture centred on regional maritime security. Its forces total about 434,000 active personnel and 67 naval vessels, with a 2025 defence budget of about $15.1 billion (IISS Military Balance 2026). It conducts counter-insurgency operations against Papuan separatists.',
    manpower: {
      active_personnel: field('433,700 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('103 (IISS Military Balance 2026)') },
    airpower: { fighters: field('49 (IISS Military Balance 2026)') },
    naval: { total_assets: field('67 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Counter-insurgency operations against Papuan separatist forces (TPNPB/OPM), ongoing (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$15.1 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('86.4% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Iran': {
    overview: 'Iran fought a direct major war against Israel and the United States in 2026, and maintains the largest conventional ground force in the Middle East despite lacking nuclear weapons. Its forces total about 610,000 active personnel, 1,513 main battle tanks and 201 fighters, with a 2025 defence budget of about $6.1 billion (IISS Military Balance 2026). It has a drone score of 8 out of 10 and conscription is in force.',
    manpower: {
      active_personnel: field('610,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('1,513 (IISS Military Balance 2026)') },
    airpower: { fighters: field('201 (IISS Military Balance 2026)') },
    naval: { total_assets: field('40 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('2026 Iran war - direct conflict with Israel and the United States, Feb–May 2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Ongoing regional proxy engagements via allied militias (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$6.1 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('72.8% (World Values Survey 2020)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Australia': {
    overview: 'Australia maintains a modest but highly capable professional military, anchored by the AUKUS nuclear submarine partnership and deep interoperability with US forces. Its forces total about 58,900 active personnel, 96 fighters and 21 naval vessels, with a 2025 defence budget of about $37.3 billion (IISS Military Balance 2026). It played a supporting role in the 2026 Iran war.',
    manpower: {
      active_personnel: field('58,900 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('36 (IISS Military Balance 2026)') },
    airpower: { fighters: field('96 (IISS Military Balance 2026)') },
    naval: { total_assets: field('21 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None formally classified in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Support role in the 2026 Iran war, scored as a supporting party (Uppsala Conflict Data Program 2026; press reporting)'),
    },
    budget: {
      annual_usd: field('$37.3 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('56.9% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Spain': {
    overview: 'Spain fields a NATO-integrated force built around amphibious and carrier aviation capability, with deep involvement in European frigate and submarine programmes. Its forces total about 122,000 active personnel, 274 main battle tanks and 182 fighters, with a 2025 defence budget of about $28.9 billion (IISS Military Balance 2026). Willingness to fight is 34%, and the index records no combat in the past five years.',
    manpower: {
      active_personnel: field('122,000 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('274 (IISS Military Balance 2026)') },
    airpower: { fighters: field('182 (IISS Military Balance 2026)') },
    naval: { total_assets: field('22 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$28.9 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('34% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Egypt': {
    overview: 'Egypt fields the largest navy in Africa and one of the largest air forces in the Middle East and North Africa, anchored by control of the strategic Suez Canal corridor. Its forces total about 438,500 active personnel, 2,480 main battle tanks and 294 fighters, on a 2025 defence budget of about $2.3 billion (IISS Military Balance 2026). Military service is mandatory.',
    manpower: {
      active_personnel: field('438,500 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('2,480 (IISS Military Balance 2026)') },
    airpower: { fighters: field('294 (IISS Military Balance 2026)') },
    naval: { total_assets: field('42 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$2.3 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('83.9% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

    'Saudi Arabia': {
    overview: 'Saudi Arabia fields the Gulf region\'s most heavily funded military and recorded among the highest societal willingness to fight in the index. Its forces total about 257,000 active personnel, 1,085 main battle tanks and 288 fighters, with a 2025 defence budget of about $72.5 billion (IISS Military Balance 2026). It is treated as a party to the 2026 Iran war and to the fighting with the Houthis in Yemen, which is our own assessment.',
    manpower: {
      active_personnel: field('257,000 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('1,085 (IISS Military Balance 2026)') },
    airpower: { fighters: field('288 (IISS Military Balance 2026)') },
    naval: { total_assets: field('19 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('Party to the 2026 Iran war (reported air strikes on Iran, March 2026) and fighting with the Houthis in Yemen (July 2026–); 2026 events are not yet coded by UCDP, so this classification is our assessment (Reuters; Armed Conflict Location & Event Data Project)'),
      minor_wars: field('None additional in 2022–2026 (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$72.5 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('94% (Gallup International 2023)', 'https://www.gallup-international.com/survey-results-and-news/survey-result/fewer-people-are-willing-to-fight-for-their-country-compared-to-ten-years-ago'),
    },
  },

    'Poland': {
    overview: 'Poland fields one of NATO\'s largest active militaries and the highest defence spending as a share of GDP among all NATO members, in the midst of a major rearmament programme. Its forces total about 173,400 active personnel, 897 main battle tanks and 77 fighters, with a 2025 defence budget of about $33.2 billion (IISS Military Balance 2026). Willingness to fight is 49% in the 2025 NATO survey.',
    manpower: {
      active_personnel: field('173,400 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('897 (IISS Military Balance 2026)') },
    airpower: { fighters: field('77 (IISS Military Balance 2026)') },
    naval: { total_assets: field('30 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$33.2 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('49% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Taiwan': {
    overview: 'Taiwan maintains a defence posture increasingly focused on asymmetric warfare - distributed lethality, mobile coastal-defence missiles, and sea-mining - in the face of a potential Chinese invasion. Its forces total about 170,600 active personnel, 830 main battle tanks and 323 fighters, with a 2025 defence budget of about $21.2 billion (IISS Military Balance 2026). Mandatory service was extended to one year in 2024.',
    manpower: {
      active_personnel: field('170,600 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('830 (IISS Military Balance 2026)') },
    airpower: { fighters: field('323 (IISS Military Balance 2026)') },
    naval: { total_assets: field('54 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$21.2 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('77% (World Values Survey 2019)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Vietnam': {
    overview: 'Vietnam fields a large, tank-heavy conventional force under its "Four Nos" non-alignment defence policy, with among the highest recorded societal willingness to fight globally. Its forces total about 450,000 active personnel, 1,379 main battle tanks and 38 naval vessels, with a 2025 defence budget of about $8.4 billion (IISS Military Balance 2026). Military service is mandatory.',
    manpower: {
      active_personnel: field('450,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('1,379 (IISS Military Balance 2026)') },
    airpower: { fighters: field('70 (IISS Military Balance 2026)') },
    naval: { total_assets: field('38 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$8.4 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('96.4% (World Values Survey 2020)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

    'Thailand': {
    overview: 'Thailand fields a regional navy built around a rare aircraft carrier, anchoring a "major non-NATO ally" defence relationship with the United States. Its forces total about 360,850 active personnel, 394 main battle tanks and 70 fighters, with a 2025 defence budget of about $5.8 billion (IISS Military Balance 2026). It had border clashes with Cambodia in 2025.',
    manpower: {
      active_personnel: field('360,850 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('394 (IISS Military Balance 2026)') },
    airpower: { fighters: field('70 (IISS Military Balance 2026)') },
    naval: { total_assets: field('33 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in 2022–2026 (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('Cambodia–Thailand border clashes (July and December 2025) (Uppsala Conflict Data Program 2026; press reporting 2025)'),
    },
    budget: {
      annual_usd: field('$5.8 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('67.7% (World Values Survey 2018)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

  'Sweden': {
    overview: 'Sweden maintains a small, technologically advanced professional military built around domestic Gripen fighters and Baltic Sea submarine denial capability, since joining NATO in 2024. Its forces total about 14,850 active personnel, 110 main battle tanks and 99 fighters, with a 2025 defence budget of about $17.1 billion (IISS Military Balance 2026). Selective conscription has been reinstated, and willingness to fight is 66%, among the highest in NATO.',
    manpower: {
      active_personnel: field('14,850 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('110 (IISS Military Balance 2026)') },
    airpower: { fighters: field('99 (IISS Military Balance 2026)') },
    naval: { total_assets: field('16 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$17.1 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('66% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Algeria': {
    overview: 'Algeria fields the Maghreb region\'s largest defence budget, built primarily around Russian-supplied equipment, amid an ongoing regional rivalry with Morocco. Its forces total about 139,000 active personnel, 1,395 main battle tanks and 99 fighters, with a 2025 defence budget of about $25.2 billion (IISS Military Balance 2026). Military service is mandatory.',
    manpower: {
      active_personnel: field('139,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('1,395 (IISS Military Balance 2026)') },
    airpower: { fighters: field('99 (IISS Military Balance 2026)') },
    naval: { total_assets: field('21 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$25.2 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('50% (placeholder, V-Dem electoral autocracy default; no independent survey data available)'),
    },
  },

  'Canada': {
    overview: 'Canada fields a modest professional military deeply integrated with US and NATO command structures, with defence spending close to the NATO 2% of GDP target. Its forces total about 63,300 active personnel and 89 fighters, with a 2025 defence budget of about $31.2 billion (IISS Military Balance 2026). Willingness to fight is 39% in the 2025 NATO survey.',
    manpower: {
      active_personnel: field('63,300 (IISS Military Balance 2026)'),
      conscription: field('No'),
    },
    land: { tanks: field('74 (IISS Military Balance 2026)') },
    airpower: { fighters: field('89 (IISS Military Balance 2026)') },
    naval: { total_assets: field('20 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$31.2 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('39% (Andžāns, Pupčenoks and Ģērmanis 2026, ISBN 978-9934-9317-9-6)', 'https://www.geopolitics.center/outputs/public-trust-in-nato-and-defence-institutions-perceptions-of-russia-and-w'),
    },
  },

  'Singapore': {
    overview: 'Singapore maintains one of the highest per-capita defence budgets in the world, sustained through universal National Service and a substantial reserve force. Its forces total about 51,000 active personnel, 96 main battle tanks and 99 fighters, with a 2025 defence budget of about $18.0 billion (IISS Military Balance 2026), drawing on National Service conscripts and a large reserve.',
    manpower: {
      active_personnel: field('51,000 (IISS Military Balance 2026)'),
      conscription: field('Yes'),
    },
    land: { tanks: field('96 (IISS Military Balance 2026)') },
    airpower: { fighters: field('99 (IISS Military Balance 2026)') },
    naval: { total_assets: field('26 (IISS Military Balance 2026)') },
    nuclear: {
      has_nuclear: field(false),
      has_triad: field(false),
    },
    combat: {
      major_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
      minor_wars: field('None in past five years (Uppsala Conflict Data Program 2026)'),
    },
    budget: {
      annual_usd: field('$18.0 billion, 2025 (IISS Military Balance 2026)'),
    },
    willingness: {
      note: field('74.3% (World Values Survey 2020)', 'https://www.worldvaluessurvey.org/WVSOnline.jsp'),
    },
  },

};