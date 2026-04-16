export interface LocationData {
  id: string;
  name: string;
  lat: number;
  lng: number;
  riskScore: number; // 0-100
  confidence: number; // 0-1
  status: 'stable' | 'warning' | 'critical';
}

export interface TimeSeriesData {
  timestamp: string;
  historical: number;
  predicted?: number;
  rainfall: number;
  riverLevel: number;
}

export interface ModelParams {
  learningRate: number;
  epochs: number;
  batchSize: number;
  hiddenLayers: number;
  lookbackPeriod: number;
  rainfallIntensity: number; // mm/hr
  humidity: number; // %
  temperature: number; // °C
}
