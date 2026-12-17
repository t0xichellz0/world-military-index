import React from 'react';
import { useSheetData } from '../data/useSheetData';
import CountryCard from '../components/CountryCard';
import CountryProfile from './CountryProfile';
import PageLogo from '../components/PageLogo';

export default function Rankings({ countryName, onOpen, onBack }) {
  const { data, loading } = useSheetData();
  const selectedCountry = countryName ? data.find(c => c.Country === countryName) : null;

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 80, color: '#666', fontSize: 13 }}>
      Loading data...
    </div>
  );

  if (selectedCountry) {
    const rank = data.findIndex(c => c.Country === selectedCountry.Country) + 1;
    return (
      <CountryProfile
        country={selectedCountry}
        rank={rank}
        onBack={onBack}
      />
    );
  }

  return (
    <div style={{ padding: '40px 24px 24px', maxWidth: 880, margin: '0 auto' }}>
      <PageLogo>
        <div style={{ width: '100%', marginTop: 28, fontSize: 16, lineHeight: 1.75, color: '#2a2a2a' }}>
          <p style={{ margin: '0 0 14px' }}>
            The World Military Index ranks countries by military power. It uses a transparent methodology that combines cumulative scores across a broad range of categories, including military personnel, conventional arms (including drones), nuclear arsenal, recent combat experience, defence budget, and societal willingness to fight.
          </p>
          <p style={{ margin: 0 }}>
            It is a transparent, research-based global assessment of military power that integrates material capabilities, combat experience, and human factors. The World Military Index goes beyond traditional inventories of military personnel and equipment by incorporating nuclear deterrence, military drone capabilities, recent combat experience, and societal willingness to fight.
          </p>
        </div>
      </PageLogo>
      {data.map((country, i) => (
        <CountryCard
          key={country.Country}
          country={country}
          rank={i + 1}
          onClick={() => onOpen(country.Country)}
        />
      ))}
    </div>
  );
}