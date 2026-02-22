'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import Map, { Marker, Popup, NavigationControl, GeolocateControl, FullscreenControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useViewModel } from '../../hooks/useViewModel';
import { MapViewModel } from '../../viewmodels/map/MapViewModel';
import { GeospatialService } from '../../services/GeospatialService';
import { SatelliteService } from '../../services/SatelliteService';
import { ProjectMarker } from './ProjectMarker';
import { ProjectPopup } from './ProjectPopup';
import { LayerControls } from './LayerControls';
import { Location } from '../../models/EnvironmentalModels';

interface MapViewProps {
  initialLocation?: Location;
  onProjectCreate?: (location: Location, geometry: any) => void;
  mapboxToken: string;
}

export const MapView: React.FC<MapViewProps> = ({
  initialLocation,
  onProjectCreate,
  mapboxToken
}) => {
  const mapRef = useRef<any>(null);
  
  const viewModel = useViewModel(() => {
    const geospatialService = new GeospatialService(
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    );
    const satelliteService = new SatelliteService(
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    );
    
    return new MapViewModel(geospatialService, satelliteService);
  }, []);
  
  const {
    center,
    zoom,
    selectedLayer,
    environmentalData,
    nearbyProjects,
    selectedProject,
    hoveredProjectId,
    isLoading,
    error,
    isDrawing,
    drawingMode,
    showUserLocation
  } = viewModel.state;
  
  useEffect(() => {
    viewModel.initialize.execute(initialLocation);
  }, []);
  
  return (
    <div className="relative w-full h-full">
      <Map
        ref={mapRef}
        mapboxAccessToken={mapboxToken}
        initialViewState={{
          latitude: center.latitude || 40.7128,
          longitude: center.longitude || -74.0060,
          zoom: zoom || 12
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle={
          selectedLayer === 'satellite'
            ? 'mapbox://styles/mapbox/satellite-streets-v12'
            : 'mapbox://styles/mapbox/light-v11'
        }
      >
        <NavigationControl position="top-right" />
        <GeolocateControl position="top-right" />
        <FullscreenControl position="top-right" />
        
        {nearbyProjects.map(project => (
          <Marker
            key={project.id}
            latitude={project.location.latitude}
            longitude={project.location.longitude}
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              viewModel.selectProject.execute(project.id);
            }}
          >
            <ProjectMarker
              type={project.type}
              status={project.status}
              isHovered={hoveredProjectId === project.id}
              isSelected={selectedProject?.id === project.id}
            />
          </Marker>
        ))}
        
        {selectedProject && (
          <Popup
            latitude={selectedProject.location.latitude}
            longitude={selectedProject.location.longitude}
            onClose={() => viewModel.selectProject.execute(null)}
            closeButton={true}
            closeOnClick={false}
            anchor="bottom"
          >
            <ProjectPopup
              project={selectedProject}
              onVerify={() => {}}
              onJoin={() => {}}
            />
          </Popup>
        )}
        
        {showUserLocation && viewModel.state.userLocation && (
          <Marker
            latitude={viewModel.state.userLocation.latitude}
            longitude={viewModel.state.userLocation.longitude}
          >
            <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
          </Marker>
        )}
      </Map>
      
      <LayerControls
        selectedLayer={selectedLayer}
        onSelectLayer={(layer) => viewModel.selectLayer.execute(layer)}
        environmentalData={environmentalData}
      />
      
      {!isDrawing && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2
                      bg-white rounded-lg shadow-lg p-2 flex gap-2">
          <button
            onClick={() => viewModel.startDrawing.execute('point')}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600
                     transition-colors"
          >
            Add Point Project
          </button>
          <button
            onClick={() => viewModel.startDrawing.execute('polygon')}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600
                     transition-colors"
          >
            Draw Area
          </button>
        </div>
      )}
      
      {isLoading && (
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3
                      flex items-center gap-3">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-500" />
          <span className="text-sm text-gray-600">Loading environmental data...</span>
        </div>
      )}
      
      {error && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2
                      bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg">
          <span>⚠️ {error}</span>
        </div>
      )}
    </div>
  );
};