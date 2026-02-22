'use client';

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet with Next.js
const fixLeafletIcons = () => {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  });
};

interface FreeMapViewProps {
  onProjectCreate?: (location: { latitude: number; longitude: number }, geometry: any) => void;
}

interface Project {
  id: string;
  name: string;
  description: string;
  type: string;
  lat: number;
  lng: number;
}

export const FreeMapView: React.FC<FreeMapViewProps> = ({ onProjectCreate }) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainer = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Central Park Restoration',
      description: 'Planting native trees in Central Park',
      type: 'reforestation',
      lat: 40.7228,
      lng: -74.0060
    },
    {
      id: '2',
      name: 'River Cleanup Initiative',
      description: 'Cleaning plastic waste from the river',
      type: 'cleanup',
      lat: 40.7028,
      lng: -73.9960
    },
    {
      id: '3',
      name: 'Community Garden Project',
      description: 'Creating urban garden spaces',
      type: 'urban-greening',
      lat: 40.7128,
      lng: -74.0160
    }
  ]);

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    // Fix Leaflet icons
    fixLeafletIcons();

    // Initialize map with OpenStreetMap tiles
    const map = L.map(mapContainer.current).setView([40.7128, -74.0060], 13);
    
    // Add OpenStreetMap tiles (completely free, no token needed)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add markers for existing projects
    projects.forEach(project => {
      const marker = L.marker([project.lat, project.lng]).addTo(map);
      
      // Create popup content
      const popupContent = `
        <div style="padding: 8px;">
          <h3 style="font-weight: bold; margin-bottom: 4px;">${project.name}</h3>
          <p style="font-size: 14px; color: #666; margin-bottom: 8px;">${project.description}</p>
          <div style="display: flex; gap: 8px;">
            <button 
              style="background: #22c55e; color: white; border: none; padding: 4px 12px; border-radius: 4px; cursor: pointer;"
              onclick="window.joinProject('${project.id}')"
            >
              Join
            </button>
            <button 
              style="background: #a855f7; color: white; border: none; padding: 4px 12px; border-radius: 4px; cursor: pointer;"
              onclick="window.verifyProject('${project.id}')"
            >
              Verify
            </button>
          </div>
        </div>
      `;
      
      marker.bindPopup(popupContent);
    });

    // Add click handler for creating new projects
    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      
      // Create a new marker
      const marker = L.marker([lat, lng]).addTo(map);
      
      // Create popup with form
      const popupContent = `
        <div style="padding: 12px; min-width: 250px;">
          <h3 style="font-weight: bold; margin-bottom: 12px;">Create New Project</h3>
          <input 
            id="project-name" 
            placeholder="Project Name" 
            style="width: 100%; padding: 6px; margin-bottom: 8px; border: 1px solid #ccc; border-radius: 4px;"
          />
          <textarea 
            id="project-desc" 
            placeholder="Description" 
            style="width: 100%; padding: 6px; margin-bottom: 8px; border: 1px solid #ccc; border-radius: 4px; min-height: 60px;"
          ></textarea>
          <select 
            id="project-type" 
            style="width: 100%; padding: 6px; margin-bottom: 12px; border: 1px solid #ccc; border-radius: 4px;"
          >
            <option value="reforestation">🌳 Reforestation</option>
            <option value="cleanup">🧹 Cleanup</option>
            <option value="renewable">☀️ Renewable</option>
            <option value="education">📚 Education</option>
            <option value="conservation">🦋 Conservation</option>
            <option value="urban-greening">🌿 Urban Greening</option>
          </select>
          <button 
            id="save-project"
            style="background: #22c55e; color: white; border: none; padding: 8px; border-radius: 4px; cursor: pointer; width: 100%;"
          >
            Create Project
          </button>
        </div>
      `;
      
      marker.bindPopup(popupContent).openPopup();
      
      // Add event listener for save button after popup opens
      setTimeout(() => {
        const saveBtn = document.getElementById('save-project');
        if (saveBtn) {
          saveBtn.onclick = () => {
            const name = (document.getElementById('project-name') as HTMLInputElement)?.value;
            const desc = (document.getElementById('project-desc') as HTMLTextAreaElement)?.value;
            const type = (document.getElementById('project-type') as HTMLSelectElement)?.value;
            
            if (name && desc) {
              const newProject = {
                id: Date.now().toString(),
                name,
                description: desc,
                type,
                lat,
                lng
              };
              
              setProjects(prev => [...prev, newProject]);
              
              // Update marker popup
              const updatedPopup = `
                <div style="padding: 8px;">
                  <h3 style="font-weight: bold; margin-bottom: 4px;">${name}</h3>
                  <p style="font-size: 14px; color: #666; margin-bottom: 8px;">${desc}</p>
                  <div style="display: flex; gap: 8px;">
                    <button style="background: #22c55e; color: white; border: none; padding: 4px 12px; border-radius: 4px;">Join</button>
                    <button style="background: #a855f7; color: white; border: none; padding: 4px 12px; border-radius: 4px;">Verify</button>
                  </div>
                </div>
              `;
              marker.bindPopup(updatedPopup);
              marker.closePopup();
              
              if (onProjectCreate) {
                onProjectCreate({ latitude: lat, longitude: lng }, null);
              }
            }
          };
        }
      }, 100);
    });

    mapRef.current = map;

    // Add layer control
    const layers = {
      'OpenStreetMap': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
      'Satellite': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'),
      'Terrain': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png')
    };
    
    L.control.layers(layers).addTo(map);

    // Cleanup
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Add global functions for button clicks
  useEffect(() => {
    (window as any).joinProject = (projectId: string) => {
      alert(`Joined project ${projectId}!`);
    };
    
    (window as any).verifyProject = (projectId: string) => {
      alert(`Verifying project ${projectId}...`);
    };
    
    return () => {
      delete (window as any).joinProject;
      delete (window as any).verifyProject;
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />
      
      {/* Layer Controls */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 min-w-[150px]">
        <div className="space-y-1">
          <button 
            className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded text-sm"
            onClick={() => {
              if (mapRef.current) {
                mapRef.current.setView([40.7128, -74.0060], 13);
              }
            }}
          >
            🌍 Reset View
          </button>
          <button 
            className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded text-sm"
            onClick={() => {
              if (mapRef.current) {
                mapRef.current.locate({setView: true, maxZoom: 16});
              }
            }}
          >
            📍 My Location
          </button>
        </div>
      </div>
      
      {/* Project Counter */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2">
        <span className="text-sm text-gray-600">
          📍 {projects.length} projects nearby
        </span>
      </div>
    </div>
  );
};