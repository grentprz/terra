export interface Location {
  latitude: number;
  longitude: number;
  geohash: string;
  address?: string;
}

export interface EnvironmentalData {
  location: Location;
  timestamp: Date;
  airQuality: AirQuality;
  vegetation: VegetationData;
  weather: WeatherData;
  carbon: CarbonData;
}

export interface AirQuality {
  index: number;
  pm25: number;
  pm10: number;
  ozone: number;
  nitrogenDioxide: number;
  category: 'good' | 'moderate' | 'unhealthy' | 'hazardous';
}

export interface VegetationData {
  ndvi: number;
  treeCoverage: number;
  health: 'poor' | 'fair' | 'good' | 'excellent';
  carbonSequestration: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
}

export interface CarbonData {
  footprint: number;
  offset: number;
  net: number;
  breakdown: {
    transportation: number;
    energy: number;
    food: number;
    consumption: number;
  };
}
export interface User {
  id: string;
  name: string;
  email: string;
  location: Location;
  preferences: UserPreferences;
  badges: Badge[];
  impactStats: ImpactStats;
}

export interface UserPreferences {
  privacyLevel: 'public' | 'community' | 'private';
  notifications: {
    environmental: boolean;
    community: boolean;
    achievements: boolean;
  };
  interests: ProjectType[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface ImpactStats {
  totalCO2Reduced: number;
  treesPlanted: number;
  projectsJoined: number;
  rank: number;
}

export type ProjectType = 
  | 'reforestation'
  | 'cleanup'
  | 'renewable'
  | 'education'
  | 'conservation'
  | 'urban-greening';
export interface CommunityProject {
  id: string;
  type: ProjectType;
  name: string;
  description: string;
  location: Location;
  creatorId: string;
  participants: string[];
  status: 'proposed' | 'active' | 'completed' | 'verified';
  createdAt: Date;
  targetDate?: Date;
  impact: ProjectedImpact;
  verification?: VerificationData;
  resources: Resource[];
}

export interface ProjectedImpact {
  co2Reduction: number;
  treesPlanted?: number;
  wasteRemoved?: number;
  peopleReached?: number;
  confidence: number;
}

export interface VerificationData {
  method: 'satellite' | 'photo' | 'manual' | 'sensor';
  timestamp: Date;
  evidence: {
    beforeImage?: string;
    afterImage?: string;
    satelliteData?: any;
    photos?: string[];
  };
  metrics: {
    actualCO2Reduction: number;
    accuracy: number;
  };
}

export interface Resource {
  id: string;
  type: 'tools' | 'funding' | 'skills' | 'land';
  name: string;
  quantity?: number;
  providerId: string;
}

export interface ImpactPrediction {
  actionType: string;
  predictedCO2Reduction: number;
  confidence: number;
  timeHorizon: number;
  costBenefit: {
    monetaryCost: number;
    timeInvestment: number;
    roi: number;
  };
  alternatives: AlternativeAction[];
}

export interface AlternativeAction {
  type: string;
  co2Reduction: number;
  effort: 'low' | 'medium' | 'high';
  reason: string;
}