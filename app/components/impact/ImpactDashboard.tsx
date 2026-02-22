import React from 'react';

interface ImpactDashboardProps {
  userId: string;
}

export const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ userId }) => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Your Impact Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm text-gray-500 mb-1">Total CO₂ Reduced</div>
          <div className="text-3xl font-bold text-green-600">0 kg</div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm text-gray-500 mb-1">Trees Planted</div>
          <div className="text-3xl font-bold text-green-600">0</div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm text-gray-500 mb-1">Projects Joined</div>
          <div className="text-3xl font-bold text-green-600">0</div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <p className="text-gray-500">No activity yet. Start by joining a project!</p>
      </div>
    </div>
  );
};