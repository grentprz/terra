import React from 'react';
import { EnvironmentalData } from '../../models/EnvironmentalModels';

interface LayerControlsProps {
  selectedLayer: 'satellite' | 'ndvi' | 'airQuality' | 'projects' | 'carbon';
  onSelectLayer: (layer: any) => void;
  environmentalData: EnvironmentalData | null;
}

export const LayerControls: React.FC<LayerControlsProps> = ({
  selectedLayer,
  onSelectLayer,
  environmentalData
}) => {
  const layers = [
    { id: 'satellite', label: 'Satellite', icon: '🛰️' },
    { id: 'ndvi', label: 'Vegetation', icon: '🌿' },
    { id: 'airQuality', label: 'Air Quality', icon: '💨' },
    { id: 'carbon', label: 'Carbon', icon: '🏭' },
    { id: 'projects', label: 'Projects', icon: '📍' }
  ] as const;
  
  return (
    <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2
                    min-w-[200px]">
      <div className="space-y-1 mb-3">
        {layers.map(layer => (
          <button
            key={layer.id}
            onClick={() => onSelectLayer(layer.id)}
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded
              transition-colors text-left
              ${selectedLayer === layer.id
                ? 'bg-green-50 text-green-700'
                : 'hover:bg-gray-50 text-gray-700'}
            `}
          >
            <span className="text-lg">{layer.icon}</span>
            <span className="flex-1 text-sm font-medium">{layer.label}</span>
            {selectedLayer === layer.id && (
              <span className="text-green-600">✓</span>
            )}
          </button>
        ))}
      </div>
      
      {environmentalData && selectedLayer !== 'satellite' && (
        <div className="border-t pt-2">
          {selectedLayer === 'ndvi' && (
            <div>
              <div className="text-xs text-gray-500 mb-1">Vegetation Health</div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${(environmentalData.vegetation.ndvi + 1) * 50}%` }}
                />
              </div>
              <div className="flex justify-between text-xs mt-1">
                <span>Barren</span>
                <span className="font-medium">
                  {(environmentalData.vegetation.ndvi * 100).toFixed(0)}%
                </span>
                <span>Lush</span>
              </div>
            </div>
          )}
          
          {selectedLayer === 'airQuality' && (
            <div>
              <div className="text-xs text-gray-500 mb-1">Air Quality Index</div>
              <div className="text-2xl font-bold">
                {environmentalData.airQuality.index}
              </div>
              <div className="text-xs capitalize">
                {environmentalData.airQuality.category}
              </div>
            </div>
          )}
          
          {selectedLayer === 'carbon' && (
            <div>
              <div className="text-xs text-gray-500 mb-1">Carbon Footprint</div>
              <div className="text-2xl font-bold">
                {environmentalData.carbon.footprint} kg
              </div>
              <div className="text-xs text-green-600">
                Offset: {environmentalData.carbon.offset} kg
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};