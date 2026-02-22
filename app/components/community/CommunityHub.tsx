import React from 'react';

interface CommunityHubProps {
  userId: string;
}

export const CommunityHub: React.FC<CommunityHubProps> = ({ userId }) => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Community Hub</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Nearby Projects</h3>
          <p className="text-gray-500">No projects in your area yet.</p>
          <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            Start a Project
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Community Matches</h3>
          <p className="text-gray-500">Find people with similar interests.</p>
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Find Matches
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Live Activity</h3>
        <p className="text-gray-500">No recent activity in your community.</p>
      </div>
    </div>
  );
};