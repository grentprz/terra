import React from 'react';
import { ProjectType } from '../../models/EnvironmentalModels';

interface ProjectMarkerProps {
  type: ProjectType;
  status: 'proposed' | 'active' | 'completed' | 'verified';
  isHovered: boolean;
  isSelected: boolean;
}

const markerColors: Record<ProjectType, string> = {
  reforestation: 'bg-green-500',
  cleanup: 'bg-blue-500',
  renewable: 'bg-yellow-500',
  education: 'bg-purple-500',
  conservation: 'bg-teal-500',
  'urban-greening': 'bg-emerald-500'
};

const statusIcons: Record<ProjectType, string> = {
  reforestation: '🌳',
  cleanup: '🧹',
  renewable: '☀️',
  education: '📚',
  conservation: '🦋',
  'urban-greening': '🌿'
};

export const ProjectMarker: React.FC<ProjectMarkerProps> = ({
  type,
  status,
  isHovered,
  isSelected
}) => {
  const size = isSelected ? 56 : isHovered ? 48 : 40;
  
  const statusColors = {
    proposed: 'border-gray-400',
    active: 'border-green-400 animate-pulse',
    completed: 'border-blue-400',
    verified: 'border-yellow-400'
  };
  
  return (
    <div
      className={`
        relative flex items-center justify-center
        ${markerColors[type]} rounded-full
        border-4 ${statusColors[status]}
        transition-all duration-200 cursor-pointer
        hover:scale-110
      `}
      style={{
        width: size,
        height: size
      }}
    >
      <span className="text-xl">
        {statusIcons[type]}
      </span>
      
      <div className={`
        absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white
        ${status === 'verified' ? 'bg-yellow-400' :
          status === 'active' ? 'bg-green-400' :
          status === 'completed' ? 'bg-blue-400' :
          'bg-gray-400'}
      `} />
    </div>
  );
};