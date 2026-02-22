import React from 'react';
import { CommunityProject } from '../../models/EnvironmentalModels';

interface ProjectPopupProps {
  project: CommunityProject;
  onVerify: () => void;
  onJoin: () => void;
}

export const ProjectPopup: React.FC<ProjectPopupProps> = ({
  project,
  onVerify,
  onJoin
}) => {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };
  
  return (
    <div className="p-4 max-w-sm">
      <h3 className="text-lg font-bold mb-1">{project.name}</h3>
      <p className="text-sm text-gray-600 mb-3">{project.description}</p>
      
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-green-50 p-2 rounded">
          <div className="text-xs text-green-600">CO₂ Reduction</div>
          <div className="text-sm font-bold">
            {formatNumber(project.impact.co2Reduction)} kg
          </div>
        </div>
        <div className="bg-blue-50 p-2 rounded">
          <div className="text-xs text-blue-600">Participants</div>
          <div className="text-sm font-bold">
            {project.participants.length}
          </div>
        </div>
      </div>
      
      {project.verification ? (
        <div className="bg-yellow-50 p-2 rounded mb-3">
          <div className="flex items-center gap-2">
            <span className="text-yellow-600">✓ Verified by Satellite</span>
            <span className="text-xs text-gray-500">
              {(project.verification.metrics.accuracy * 100).toFixed(0)}% accuracy
            </span>
          </div>
        </div>
      ) : (
        <button
          onClick={onVerify}
          className="w-full mb-2 px-3 py-2 bg-purple-500 text-white rounded
                   hover:bg-purple-600 transition-colors text-sm"
        >
          🛰️ Verify with Satellite
        </button>
      )}
      
      <div className="flex gap-2">
        <button
          onClick={onJoin}
          className="flex-1 px-3 py-2 bg-green-500 text-white rounded
                   hover:bg-green-600 transition-colors text-sm"
        >
          Join Project
        </button>
        <button
          className="px-3 py-2 border border-gray-300 rounded
                   hover:bg-gray-50 transition-colors text-sm"
        >
          Details
        </button>
      </div>
    </div>
  );
};