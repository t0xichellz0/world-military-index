import React from 'react';
import PageLogo from '../components/PageLogo';
import { DRONE_SCALE } from '../data/droneScale';

const CATEGORIES = [
  { title: 'Military Personnel', weight: '20%', desc: 'This category score is based on the size of active military personnel (excluding voluntary organisations and reserve forces) and the presence of conscription. The country with the largest armed forces receives 17 points, with other countries receiving points in proportion to the maximum. Countries with an active conscription system, reflecting the potential for a broader pool of militarily trained citizens and greater mobilisation capacity, receive an additional 3 points.' },
  { title: 'Conventional Arms', weight: '25%', desc: 'The conventional arms category comprises four categories: main battle tanks, fighter jets, combat vessels, and military drones. Only equipment in service is counted. While this approach omits many other categories of military equipment, it focuses on the most representative assets across the land, sea, and air domains. Each of the four categories can award up to 6.25 points, with the highest-ranked country in the first three categories receiving the full points and others receiving a proportionate share.' },
  { title: 'Nuclear Arsenal', weight: '15%', desc: 'This category assesses whether the country has a nuclear arsenal (hosting another country\'s nuclear weapons does not qualify) and a nuclear triad. Nuclear weapons constitute a powerful instrument of deterrence and provide a last-resort capability to inflict devastating damage on an adversary. Here, a nuclear arsenal accounts for 10 points, while a nuclear triad (operational land-based, sea-based, and air-delivery capabilities) accounts for an additional 5 points.' },
  { title: 'Recent Combat Experience', weight: '15%', desc: 'This category assesses whether the country has engaged in a minor armed conflict or a war over the past five years. Definitions of both are based on the Uppsala Conflict Data Program (UCDP) methodology. Recent combat experience matters because it enables armed forces to test and refine their capabilities, tactics, command structures, and operational procedures under real-world battlefield conditions. Engagement in at least one war earns 15 points, whereas engagement in a minor armed conflict alone earns 5 points (the two do not sum).' },
  { title: 'Defence Budget', weight: '15%', desc: 'Military expenditure is measured in absolute US dollars, reflecting the financial resources devoted to military capabilities. The country with the highest military expenditure receives 15 points, while all other countries receive points in proportion to the highest observed value. Differences in domestic purchasing power are not taken into account.' },
  { title: 'Societal Willingness to Fight', weight: '10%', desc: 'Societal willingness to fight helps explain the readiness of society - and the armed forces, as an integral part of it - to fight for their country. We use the latest available data, measured as the percentage of society ready to fight for their country, from reputable multi-country surveys, including the World Values Survey, European Values Study, WIN/Gallup International, and the Centre for Geopolitical Studies Riga. For countries with no comparable data available, we use a placeholder based on V-Dem regime type: 50% for autocracies and 30% for democracies.' },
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
          The World Military Index ranks countries by military power. It uses a transparent methodology that combines cumulative scores across a broad range of categories, including military personnel, conventional arms (including drones), nuclear arsenal, recent combat experience, defence budget, and societal willingness to fight.
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8, marginTop: 12 }}>
          Other factors - such as political leadership, alliances, military training, command and control, intelligence and counterintelligence, reconnaissance, logistics, and civilian-military cooperation - matter and can be decisive in both minor and major wars, but are difficult to quantify.
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8, marginTop: 12 }}>
          The index starts with the number of active military personnel of each country, excluding voluntary organisations and reserve forces. The 30 countries with the largest armed forces are then analysed and ranked. Depending on the category, countries receive points either in proportion to the highest observed value or according to predefined scoring criteria.
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8, marginTop: 12 }}>
          Military personnel account for 20%, conventional arms for 25%, nuclear arsenal for 15%, recent combat experience for 15%, military expenditure for 15%, and societal willingness to fight for 10%.
        </div>
        <div style={{ fontSize: 16, color: '#2a2a2a', lineHeight: 1.8, marginTop: 12 }}>
          Where possible, data come from reputable institutions and initiatives, including the International Institute for Strategic Studies (IISS), the Stockholm International Peace Research Institute (SIPRI), the Uppsala Conflict Data Program (UCDP) and the World Values Survey (WVS).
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
          Given the absence of a widely accepted, standardised measure of military drone capabilities, the World Military Index uses its own assessment framework. Accordingly, we assess each country's drone capabilities within the conventional arms category. Each country receives a drone grade from 0 to 10: 0 for no identifiable military drone capability and 10 (equivalent to 6.25 points) for mass production and broad, systematic use in intense, large-scale warfare, where drones are a central combat instrument.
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
          Comparing military powers is notoriously difficult. Smaller but better-trained and better-equipped armies, employing advanced strategies and tactics, can defeat larger ones. Over the past decades, Israel has been the most notable example of defeating numerically much larger armies of neighbouring states. By contrast, much larger, technologically advanced armies have struggled to defeat inferior adversaries - the United States was unable to subdue Afghanistan, Iraq, and, most recently, Iran.
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8, marginTop: 10 }}>
          Most armies are designed for specific geographical areas and prepared to fight particular adversaries. For example, North Korea's armed forces are organised to fight South Korea and would be unable to sustain independent conventional military operations far beyond its borders. Also, not only the number but the type of military equipment matters. While both the MiG-21 and the F-22 are fighter jets, and both the T-55 and the Merkava 4 are tanks, their capabilities are hardly comparable. Therefore, the World Military Index combines various factors to compensate for these limitations.
        </div>
        <div style={{ fontSize: 15, color: '#333', lineHeight: 1.8, marginTop: 10, fontStyle: 'italic' }}>
          Ultimately, the true effectiveness of military power can be tested only in war.
        </div>
      </div>

    </div>
  );
}