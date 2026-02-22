import { ViewModel } from '../base/ViewModel';
import { Location, EnvironmentalData, CommunityProject } from '../../models/EnvironmentalModels';
import { GeospatialService } from '../../services/GeospatialService';
import { SatelliteService } from '../../services/SatelliteService';

interface MapState {
  center: Location;
  zoom: number;
  bounds: any | null;
  selectedLayer: 'satellite' | 'ndvi' | 'airQuality' | 'projects' | 'carbon';
  environmentalData: EnvironmentalData | null;
  nearbyProjects: CommunityProject[];
  heatmapData: any | null;
  selectedProject: CommunityProject | null;
  hoveredProjectId: string | null;
  isLoading: boolean;
  error: string | null;
  isDrawing: boolean;
  drawingMode: 'polygon' | 'point' | null;
  userLocation: Location | null;
  showUserLocation: boolean;
}

export class MapViewModel extends ViewModel<MapState> {
  constructor(
    private geospatialService: GeospatialService,
    private satelliteService: SatelliteService
  ) {
    super({
      center: { latitude: 0, longitude: 0, geohash: '' },
      zoom: 12,
      bounds: null,
      selectedLayer: 'satellite',
      environmentalData: null,
      nearbyProjects: [],
      heatmapData: null,
      selectedProject: null,
      hoveredProjectId: null,
      isLoading: false,
      error: null,
      isDrawing: false,
      drawingMode: null,
      userLocation: null,
      showUserLocation: false
    });
  }
  
  readonly initialize = this.createCommand(
    async (userLocation?: Location) => {
      this.setState({ isLoading: true, error: null });
      
      try {
        let location = userLocation;
        if (!location) {
          location = await this.getCurrentLocation();
          this.setState({ userLocation: location, showUserLocation: true });
        }
        
        await this.loadLocationData.execute(location);
        
      } catch (error: any) {
        this.setState({ 
          error: 'Failed to initialize map: ' + error.message,
          isLoading: false 
        });
      }
    }
  );
  
  readonly loadLocationData = this.createCommand(
    async (location: Location) => {
      this.setState({ isLoading: true, error: null, center: location });
      
      try {
        const [environmentalData, nearbyProjects] = await Promise.all([
          this.geospatialService.getEnvironmentalData(location),
          this.geospatialService.findNearbyProjects(location, 10)
        ]);
        
        this.setState({
          environmentalData,
          nearbyProjects,
          isLoading: false
        });
        
      } catch (error: any) {
        this.setState({
          error: 'Failed to load location data: ' + error.message,
          isLoading: false
        });
      }
    }
  );
  
  readonly selectLayer = this.createCommand(
    async (layer: MapState['selectedLayer']) => {
      this.setState({ selectedLayer: layer });
    }
  );
  
  readonly selectProject = this.createCommand(
    async (projectId: string | null) => {
      if (!projectId) {
        this.setState({ selectedProject: null });
        return;
      }
      
      const project = this.state.nearbyProjects.find(p => p.id === projectId);
      this.setState({ selectedProject: project || null });
    }
  );
  
  readonly hoverProject = this.createCommand(
    (projectId: string | null) => {
      this.setState({ hoveredProjectId: projectId });
    }
  );
  
  readonly startDrawing = this.createCommand(
    (mode: 'polygon' | 'point') => {
      this.setState({ isDrawing: true, drawingMode: mode });
    }
  );
  
  readonly cancelDrawing = this.createCommand(
    () => {
      this.setState({ isDrawing: false, drawingMode: null });
    }
  );
  
  private async getCurrentLocation(): Promise<Location> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'));
        return;
      }
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            geohash: ''
          });
        },
        (error) => reject(error)
      );
    });
  }
}