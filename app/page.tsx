'use client';

import React, { useState } from 'react';
import { FreeMapView } from './components/map/FreeMapView';
import { ImpactDashboard } from './components/impact/ImpactDashboard';
import { CommunityHub } from './components/community/CommunityHub';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'map' | 'impact' | 'community'>('map');
  
  return (
    <div className="h-screen flex flex-col">
      <header className="bg-green-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">🌍 Terra</h1>
          
          <nav className="flex gap-2">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-4 py-2 rounded transition-colors ${
                activeTab === 'map' 
                  ? 'bg-white text-green-600' 
                  : 'hover:bg-green-700'
              }`}
            >
              🗺️ Mapp
            </button>
            <button
              onClick={() => setActiveTab('impact')}
              className={`px-4 py-2 rounded transition-colors ${
                activeTab === 'impact' 
                  ? 'bg-white text-green-600' 
                  : 'hover:bg-green-700'
              }`}
            >
              📊 Impact
            </button>
            <button
              onClick={() => setActiveTab('community')}
              className={`px-4 py-2 rounded transition-colors ${
                activeTab === 'community' 
                  ? 'bg-white text-green-600' 
                  : 'hover:bg-green-700'
              }`}
            >
              👥 Community
            </button>
          </nav>
          
          <div className="flex items-center gap-3">
            <span className="text-sm">Guest</span>
            <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white" />
          </div>
        </div>
      </header>
      
      <main className="flex-1 relative">
        {activeTab === 'map' && (
          <FreeMapView
            onProjectCreate={(location, geometry) => {
              console.log('New project created at:', location);
            }}
          />
        )}
        
        {activeTab === 'impact' && (
          <ImpactDashboard userId="guest" />
        )}
        
        {activeTab === 'community' && (
          <CommunityHub userId="guest" />
        )}
      </main>
    </div>
  );
}