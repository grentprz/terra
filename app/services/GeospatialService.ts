import { Location, EnvironmentalData, CommunityProject } from '../models/EnvironmentalModels';

export class GeospatialService {
  constructor(private baseUrl: string) {}
  
  async getEnvironmentalData(location: Location): Promise<EnvironmentalData> {
    // Mock data for now
    return {
      location,
      timestamp: new Date(),
      airQuality: {
        index: 42,
        pm25: 8.5,
        pm10: 15.2,
        ozone: 0.03,
        nitrogenDioxide: 0.01,
        category: 'good'
      },
      vegetation: {
        ndvi: 0.65,
        treeCoverage: 45,
        health: 'good',
        carbonSequestration: 120
      },
      weather: {
        temperature: 22,
        humidity: 65,
        pressure: 1013,
        windSpeed: 5
      },
      carbon: {
        footprint: 850,
        offset: 120,
        net: 730,
        breakdown: {
          transportation: 320,
          energy: 280,
          food: 150,
          consumption: 100
        }
      }
    };
  }
  
  async findNearbyProjects(
    location: Location,
    radiusKm: number,
    type?: string
  ): Promise<CommunityProject[]> {
    // Mock data
    return [
      {
        id: '1',
        type: 'reforestation',
        name: 'Central Park Restoration',
        description: 'Planting native trees in Central Park',
        location: {
          latitude: location.latitude + 0.01,
          longitude: location.longitude - 0.01,
          geohash: ''
        },
        creatorId: 'user1',
        participants: ['user1', 'user2'],
        status: 'active',
        createdAt: new Date(),
        impact: {
          co2Reduction: 5000,
          treesPlanted: 100,
          confidence: 0.85
        },
        resources: []
      },
      {
        id: '2',
        type: 'cleanup',
        name: 'River Cleanup',
        description: 'Cleaning plastic waste from the river',
        location: {
          latitude: location.latitude - 0.02,
          longitude: location.longitude + 0.015,
          geohash: ''
        },
        creatorId: 'user3',
        participants: ['user3', 'user4', 'user5'],
        status: 'proposed',
        createdAt: new Date(),
        impact: {
          co2Reduction: 200,
          wasteRemoved: 500,
          confidence: 0.9
        },
        resources: []
      }
    ];
  }
  
  async getHeatmapLayer(
    bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number },
    layer: 'ndvi' | 'airQuality' | 'carbon'
  ): Promise<GeoJSON.FeatureCollection> {
    // Mock heatmap data
    const features = [];
    for (let i = 0; i < 100; i++) {
      const lat = bounds.minLat + Math.random() * (bounds.maxLat - bounds.minLat);
      const lng = bounds.minLng + Math.random() * (bounds.maxLng - bounds.minLng);
      
      features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [lng, lat]
        },
        properties: {
          value: Math.random(),
          [layer]: Math.random()
        }
      });
    }
    
    return {
      type: 'FeatureCollection',
      features
    };
  }
  
  async createProject(project: Omit<CommunityProject, 'id'>): Promise<CommunityProject> {
    return {
      ...project,
      id: Math.random().toString(36).substr(2, 9)
    };
  }
}