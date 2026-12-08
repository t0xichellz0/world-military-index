import React from 'react';
import PageLogo from '../components/PageLogo';

const DRONE_SCALE = [
  [10, 'Very high', 'Mass production and broad, systematic use in intense, large-scale warfare; drones are a central combat instrument.'],
  [9, 'Exceptionally high', 'Mass domestic production, a diverse arsenal and extensive combat experience; drones are an essential part of military operations.'],
  [8, 'High', 'Advanced domestic production of combat drones, regular use in combat and/or significant exports.'],
  [7, 'High', 'Domestic production of combat or strike drones, proven combat effectiveness and/or considerable exports.'],
  [6, 'Medium-high', 'Considerable drone arsenal, developed operating capability and some combat experience.'],
  [5, 'Medium', 'Significant arsenal and limited combat experience; partial domestic production or import dependence.'],
  [4, 'Medium-low', 'Several drone systems, domestic development programmes or significant procurement, but little combat experience.'],
  [3, 'Limited', 'A few domestic programmes or imported military systems; little or negligible combat experience.'],
  [2, 'Low', 'Small military drone arsenal, mainly for intelligence and surveillance; practically no combat experience.'],
  [1, 'Very low', 'Isolated military drones or experimental capabilities without significant operational capacity.'],
  [0, 'None', 'No identifiable military drone capability.'],
];

const CATEGORIES = [
  { title: 'Military Personnel', weight: '20%', desc: 'The starting point is the number of active military personnel (this excludes voluntary organizations and reserve forces). Countries with the numerically largest armed forces are further analyzed and ranked. Assessment is scored out of 17 points based on active personnel count relative to the highest-ranked country, plus 3 points if the state actively conducts conscription, meaning an actual call-up takes place, not only a legal provision that is never applied - conscription indicates greater reserve mobilization capability.' },
  { title: 'Conventional Arms', weight: '25%', desc: 'Includes the number of main battle tanks, fighter jets, and total military vessels, together with a drone score. Each of the four components contributes up to 6.25 points. Vessels are counted from the IISS Military Balance: submarines, principal surface combatants, corvettes, mine warfare vessels, and principal amphibious and landing ships. Other patrol boats and fast craft, landing craft, logistics and support ships, and vessels of armies, coast guards and other paramilitary services are not counted. Only equipment in service is counted; equipment in store is excluded. China has the highest count and sets the maximum. While this approach omits many other categories of military equipment, these are selected as the most representative of the land, sea, and air domains.' },
  { title: 'Nuclear Arsenal', weight: '15%', desc: 'Assesses whether the country has a nuclear arsenal and if it possesses a nuclear triad. While nuclear weapons are primarily meant for deterrence, their existence is a notable factor in measuring military power. A nuclear arsenal accounts for 10 points, while a nuclear triad accounts for 5 points. A capability is counted when it is operational and documented by authoritative independent sources such as the SIPRI Yearbook, even if the state itself has not declared it. Systems that are in development, in testing, or merely declared do not qualify. A triad requires operational land-based, sea-based and air-delivered legs.' },
  { title: 'Recent Combat Experience', weight: '15%', desc: 'Assesses whether the country has engaged in a major or minor war over the past five years. Definitions based on the Uppsala Conflict Data Program (UCDP) methodology. Engagement in a major war results in 15 points; engagement in only a minor war results in 5 points. Countries with no qualifying conflict receive 0. The period assessed is 2022–2026. A country that is a primary party to a conflict is scored on the intensity of that conflict; a country that only sends supporting troops to the war of another party receives the minor-war score.' },
  { title: 'Defence Budget', weight: '15%', desc: 'The national defence budget is assessed in absolute USD terms. This helps determine not only the resources devoted to the armed forces but also corroborates the level of modernity and size of the armed forces.' },
  { title: 'Societal Willingness to Fight', weight: '10%', desc: 'This factor helps explain the readiness of society - and the armed forces as an integral part of it - to fight for their country. Based on survey data from the Center for Geopolitical Studies Riga, the European Values Study, the World Values Survey and WIN/Gallup International. Where no survey data exists (North Korea, Thailand, Algeria, Singapore), a placeholder is set by V-Dem regime type: 50% for closed or electoral autocracies and 30% for electoral or liberal democracies. All four are currently classed as autocracies by V-Dem (2026 report), so each uses 50% until reliable data is available.' },
];

export default function Methodology() {
  return (
    <div style={{ padding: '32px 24px', maxWidth: 880, margin: '0 auto', fontFamily: "'Open Sans', 'Helvetica Neue', Arial, sans-serif" }}>

      <PageLogo />

      <div style={{
        padding: '0 4px', marginBottom: 40
      }}>
        <div style={{ fontSize: 12, letterSpacing: 2.5, color: '#1a1a1a', fontWeight: 700, marginBottom: 14, textTransform: 'uppercase' }}>
          Overview
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8 }}>
          The World Military Index ranks the top military powers based on measurable criteria where possible. The priority is to use objective, verifiable data to avoid subjectivity. The index uses data on military personnel, conventional arms, nuclear arsenals, recent combat experience, defence budgets, and societal willingness to fight.
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8, marginTop: 12 }}>
          The highest-ranked country in each category receives the maximum points. All others receive points relative to the highest value.
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8, marginTop: 12 }}>
          Data come from reputable, neutral scientific institutions and initiatives such as the International Institute for Strategic Studies (IISS), IISS Military Balance and Stockholm International Peace Research Institute (SIPRI). Assessed based on the latest data from the European Values Study (EVS), where possible, and other data where no data is available from these sources. At least two sources are used per data point where possible, since governments may overreport or underreport numbers.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 36, marginBottom: 40 }}>
        {CATEGORIES.map(cat => (
          <div key={cat.title} style={{
            background: '#ffffff', borderTop: '2px solid #1a1a1a',
            padding: '16px 2px 4px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontFamily: "'Open Sans', 'Helvetica Neue', Arial, sans-serif", fontSize: 18, fontWeight: 600, color: '#1a1a1a' }}>{cat.title}</div>
              <div style={{
                fontSize: 13, color: '#1a1a1a', fontWeight: 600,
                letterSpacing: 1, flexShrink: 0, marginLeft: 8
              }}>{cat.weight}</div>
            </div>
            <div style={{ fontSize: 15, color: '#444', lineHeight: 1.7 }}>{cat.desc}</div>
          </div>
        ))}
      </div>

      <div style={{
        background: '#ffffff', borderTop: '2px solid #1a1a1a',
        padding: '20px 2px 0', marginBottom: 40
      }}>
        <div style={{ fontSize: 12, letterSpacing: 2.5, color: '#1a1a1a', fontWeight: 700, marginBottom: 14, textTransform: 'uppercase' }}>
          Conventional Arms: Drone Score
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8, marginTop: 0 }}>
          Although there is no credible method or index to measure drone power, drones cannot be ignored when assessing military power. Therefore, we offer our assessment of each country's drone capacities as part of the conventional arms category. Each country receives a drone score from 0 to 10, which contributes up to 6.25 of the 25 conventional arms points (the same weight as tanks, fighter jets and vessels). The scale is shown below.
        </div>
        <div style={{ marginTop: 14, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, color: '#444', lineHeight: 1.6 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '2px solid #1a1a1a' }}>
                <th style={{ padding: '6px 10px' }}>Points</th>
                <th style={{ padding: '6px 10px' }}>Capability level</th>
                <th style={{ padding: '6px 10px' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {DRONE_SCALE.map(r => (
                <tr key={r[0]} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '6px 10px', fontWeight: 700 }}>{r[0]}</td>
                  <td style={{ padding: '6px 10px', whiteSpace: 'nowrap' }}>{r[1]}</td>
                  <td style={{ padding: '6px 10px' }}>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{
        background: '#ffffff', borderTop: '2px solid #1a1a1a',
        padding: '20px 2px 0'
      }}>
        <div style={{ fontSize: 12, letterSpacing: 2.5, color: '#1a1a1a', fontWeight: 700, marginBottom: 14, textTransform: 'uppercase' }}>
          Caveats
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8 }}>
          Comparing military powers is notoriously difficult. Smaller but better-trained and equipped armies using advanced strategies and tactics can defeat larger armies. Over the past decades, Israel has been the most notable example of defeating much larger armies of neighbouring states. On the other hand, much larger, technologically advanced armies have struggled to defeat inferior adversaries - the United States was unable to subdue Afghanistan or Iraq.
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8, marginTop: 10 }}>
          Most armies are designed for specific geographical areas and prepared to fight particular adversaries. For example, North Korea's armed forces are organised to fight South Korea and would not be able to project conventional power far from their borders. Not only the number but the type of military equipment matters - while both MiG-21 and F-22 are fighter jets, and both T-55 and Merkava 4 are tanks, their capabilities are hardly comparable.
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8, marginTop: 10 }}>
          Other aspects - such as military training, command and control, intelligence and counterintelligence, reconnaissance, logistics, civilian-military cooperation, and alliances - all matter and can be decisive in minor and major wars, but are difficult to quantify.
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8, marginTop: 10, fontStyle: 'italic' }}>
          Ultimately, one only truly knows a country's military worth after a war ends.
        </div>
      </div>

    </div>
  );
}