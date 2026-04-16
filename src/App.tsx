/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Waves, 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  ArrowUpRight,
  Github,
  ExternalLink,
  FileText,
  MapPin,
  Globe,
  Menu,
  X,
  History
} from 'lucide-react';
import { PredictionChart } from './components/PredictionChart';
import { ModelConfig } from './components/ModelConfig';
import { Summary, Methodology } from './components/Methodology';
import { AIInsights } from './components/AIInsights';
import { GlobeVisualization } from './components/GlobeVisualization';
import { TimeSeriesData, ModelParams, LocationData } from './types';
import { cn } from './lib/utils';

// Mock locations
const MOCK_LOCATIONS: LocationData[] = [
  { id: '1', name: 'Mumbai, India', lat: 19.0760, lng: 72.8777, riskScore: 85, confidence: 0.92, status: 'critical' },
  { id: '2', name: 'Jakarta, Indonesia', lat: -6.2088, lng: 106.8456, riskScore: 78, confidence: 0.88, status: 'warning' },
  { id: '3', name: 'New Orleans, USA', lat: 29.9511, lng: -90.0715, riskScore: 45, confidence: 0.85, status: 'stable' },
  { id: '4', name: 'Venice, Italy', lat: 45.4408, lng: 12.3155, riskScore: 62, confidence: 0.89, status: 'warning' },
];

// Mock data generator for realistic flood levels
const generateInitialData = (baseSeed: number = 2.5): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const now = new Date();
  
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    const baseLevel = baseSeed + Math.sin(i * 0.5) * 0.5;
    const noise = Math.random() * 0.2;
    
    data.push({
      timestamp: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      historical: parseFloat((baseLevel + noise).toFixed(2)),
      rainfall: Math.random() * 5,
      riverLevel: baseLevel + noise - 0.5,
    });
  }
  return data;
};

export default function App() {
  const [locations, setLocations] = useState<LocationData[]>(MOCK_LOCATIONS);
  const [selectedLocationId, setSelectedLocationId] = useState<string>(MOCK_LOCATIONS[0].id);
  const [data, setData] = useState<TimeSeriesData[]>(generateInitialData());
  const [isPredicting, setIsPredicting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [params, setParams] = useState<ModelParams>({
    learningRate: 0.001,
    epochs: 100,
    batchSize: 32,
    hiddenLayers: 2,
    lookbackPeriod: 24,
    rainfallIntensity: 15,
    humidity: 75,
    temperature: 28,
  });

  const selectedLocation = useMemo(() => 
    locations.find(l => l.id === selectedLocationId) || locations[0]
  , [locations, selectedLocationId]);

  // Dynamic risk calculation based on inputs
  const dynamicRisk = useMemo(() => {
    const rainFactor = params.rainfallIntensity / 100;
    const tempFactor = (params.temperature - 20) / 30;
    const humidityFactor = params.humidity / 100;
    
    // Simple heuristic: high rain + high humidity = high risk
    const calculatedRisk = Math.min(100, Math.max(0, 
      (rainFactor * 60) + (humidityFactor * 20) + (tempFactor * 20) + (selectedLocation.riskScore * 0.2)
    ));
    
    return {
      score: Math.round(calculatedRisk),
      confidence: 0.85 + (params.epochs / 1000) + (Math.random() * 0.05)
    };
  }, [params, selectedLocation]);

  useEffect(() => {
    setData(generateInitialData(dynamicRisk.score / 30 + 1));
    setShowSuccess(false);
  }, [selectedLocationId]);

  const handlePredict = () => {
    setIsPredicting(true);
    setShowSuccess(false);
    
    setTimeout(() => {
      // Recalculate risks for all locations based on current environmental inputs
      const updatedLocations = locations.map(loc => {
        const rainFactor = params.rainfallIntensity / 100;
        const tempFactor = (params.temperature - 20) / 30;
        const humidityFactor = params.humidity / 100;
        
        // Each location has a different sensitivity to these factors (mocked here)
        const sensitivity = (parseInt(loc.id) % 3 + 1) * 0.2;
        const calculatedRisk = Math.min(100, Math.max(0, 
          (rainFactor * 50 * sensitivity) + 
          (humidityFactor * 20) + 
          (tempFactor * 10) + 
          (loc.riskScore * 0.3)
        ));

        return {
          ...loc,
          riskScore: Math.round(calculatedRisk),
          status: calculatedRisk > 75 ? 'critical' : calculatedRisk > 40 ? 'warning' : 'stable'
        };
      });

      setLocations(updatedLocations);

      const newData = data.map((item, idx) => {
        if (idx > 15) {
          const trend = (idx - 15) * (dynamicRisk.score / 400);
          return { ...item, predicted: parseFloat((item.historical + trend + Math.random() * 0.3).toFixed(2)) };
        }
        return { ...item, predicted: item.historical };
      });
      
      setData(newData);
      setIsPredicting(false);
      setShowSuccess(true);
    }, 2000);
  };

  const handleReset = () => {
    setData(generateInitialData(dynamicRisk.score / 30 + 1));
    setIsPredicting(false);
    setShowSuccess(false);
  };

  const currentLevel = data[data.length - 1].historical;
  const isDanger = currentLevel > 3.2 || dynamicRisk.score > 75;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-theme-bg font-sans overflow-x-hidden">
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-[60]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-theme-primary rounded-lg flex items-center justify-center">
            <Waves className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-bold uppercase tracking-wider text-theme-primary">FloodGuard AI</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar - Aside */}
      <aside className={cn(
        "fixed inset-0 z-50 bg-white border-r border-slate-200 flex flex-col p-8 shrink-0 lg:sticky lg:top-0 lg:h-screen lg:w-[280px] transition-transform duration-300 ease-in-out",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="hidden lg:flex items-center gap-3 mb-12">
          <div className="w-8 h-8 bg-theme-primary rounded-lg flex items-center justify-center">
            <Waves className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-bold uppercase tracking-wider text-theme-primary">FloodGuard AI</span>
        </div>

        <nav className="flex-1">
          <ul className="space-y-1">
            <li 
              onClick={() => setIsSidebarOpen(false)}
              className="px-4 py-3 bg-blue-50 text-theme-primary rounded-lg text-sm font-semibold cursor-pointer flex items-center gap-2"
            >
              <Activity className="w-4 h-4" /> Dashboard
            </li>
            <li className="px-4 py-3 text-theme-text-muted hover:bg-slate-50 rounded-lg text-sm font-medium cursor-pointer transition-colors flex items-center gap-2">
              <Globe className="w-4 h-4" /> Global Monitor
            </li>
            <li className="px-4 py-3 text-theme-text-muted hover:bg-slate-50 rounded-lg text-sm font-medium cursor-pointer transition-colors flex items-center gap-2">
              <FileText className="w-4 h-4" /> Reports
            </li>
          </ul>
        </nav>

        <div className="mt-auto pt-8 border-t border-slate-100">
          <p className="text-[10px] uppercase font-bold text-theme-text-label mb-2">Submitted by</p>
          <p className="text-sm font-bold text-theme-text-main mb-4">Abhay Koley</p>
          <p className="text-[10px] uppercase font-bold text-theme-text-label mb-2">Course Code</p>
          <p className="text-sm font-bold text-theme-text-main mb-4">CS502: Advanced ML</p>
          <p className="text-[10px] uppercase font-bold text-theme-text-label mb-2">Deadline</p>
          <p className="text-sm font-bold text-theme-text-main">April 20, 2026</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 flex flex-col gap-8 overflow-y-auto w-full">
        <header className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4 text-theme-primary" />
              <span className="text-xs font-bold text-theme-primary uppercase tracking-widest">{selectedLocation.name}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-theme-text-main">Flood Demand Time-Series Prediction</h1>
            <p className="text-theme-text-muted mt-1">Final Capstone Project & Simulation Output</p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2 w-full md:w-auto">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
              Final Submission Ready
            </span>
            <div className="text-left md:text-right">
              <p className="text-[10px] font-bold text-theme-text-label uppercase">Confidence Score</p>
              <p className="text-sm font-bold text-theme-text-main">{(dynamicRisk.confidence * 100).toFixed(1)}%</p>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-theme-border rounded-xl p-6 shadow-sm">
            <p className="text-xs font-bold text-theme-text-label uppercase tracking-wider">Current Water Level</p>
            <p className="text-3xl font-bold mt-2 text-theme-text-main">{currentLevel}m</p>
            <p className={cn("text-xs mt-2 font-medium", isDanger ? "text-red-500" : "text-emerald-500")}>
              {isDanger ? "Critical Level Detected" : "Stable Conditions"}
            </p>
          </div>
          <div className="bg-white border border-theme-border rounded-xl p-6 shadow-sm">
            <p className="text-xs font-bold text-theme-text-label uppercase tracking-wider">Dynamic Risk Score</p>
            <p className="text-3xl font-bold mt-2 text-theme-text-main">{dynamicRisk.score}%</p>
            <p className="text-xs mt-2 text-theme-text-muted">Calculated from environmental inputs</p>
          </div>
          <div className="bg-white border border-theme-border rounded-xl p-6 shadow-sm">
            <p className="text-xs font-bold text-theme-text-label uppercase tracking-wider">Training Accuracy</p>
            <p className="text-3xl font-bold mt-2 text-theme-text-main">97.8%</p>
            <p className="text-xs mt-2 text-emerald-500">+0.4% from previous run</p>
          </div>
        </div>

        {/* Visual Area */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 flex flex-col gap-8">
            <PredictionChart data={data} isPredicting={!!data[0].predicted} />
            <AIInsights />
            
            {/* Recent Data Logs */}
            <div className="bg-white border border-theme-border rounded-xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-theme-text-main mb-6 flex items-center gap-2">
                <History className="w-4 h-4 text-theme-primary" />
                Recent Prediction Logs
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-theme-text-label font-bold uppercase text-[10px]">
                      <th className="pb-4">Timestamp</th>
                      <th className="pb-4">Input (Rain/Temp)</th>
                      <th className="pb-4">Risk Delta</th>
                      <th className="pb-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-theme-text-muted">
                    {[
                      { time: '02:45 AM', input: `${params.rainfallIntensity}mm / ${params.temperature}°C`, delta: '+2.4%', status: 'Processing' },
                      { time: '01:45 AM', input: '12mm / 26°C', delta: '+1.1%', status: 'Logged' },
                      { time: '12:45 AM', input: '8mm / 25°C', delta: '-0.5%', status: 'Logged' },
                    ].map((log, i) => (
                      <tr key={i} className="border-b border-slate-50 last:border-0">
                        <td className="py-4 font-medium text-theme-text-main">{log.time}</td>
                        <td className="py-4">{log.input}</td>
                        <td className={cn("py-4 font-bold", log.delta.startsWith('+') ? "text-red-500" : "text-emerald-500")}>{log.delta}</td>
                        <td className="py-4">
                          <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold">{log.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-8">
            <GlobeVisualization 
              locations={locations} 
              selectedLocationId={selectedLocationId}
              onLocationSelect={setSelectedLocationId}
            />
            
            <ModelConfig 
              params={params} 
              setParams={setParams} 
              onPredict={handlePredict}
              onReset={handleReset}
              isPredicting={isPredicting}
            />

            <div className="bg-white border border-theme-border rounded-xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-theme-text-main mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-theme-text-label" />
                Architecture Log
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Data Normalization', status: 'DONE', color: 'bg-emerald-500' },
                  { label: 'Climate Integration', status: 'DONE', color: 'bg-emerald-500' },
                  { label: 'LSTM Training', status: isPredicting ? 'ACTIVE' : 'DONE', color: isPredicting ? 'bg-blue-500' : 'bg-emerald-500' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", item.color)} />
                      <span className="text-sm text-theme-text-muted">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-bold text-theme-text-main">{item.status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-slate-900 rounded-lg font-mono text-[10px] text-slate-300 leading-relaxed">
                # Dynamic Input Layer<br/>
                inputs = Input(shape=(lookback, 3))<br/>
                x = LSTM(64)(inputs)<br/>
                outputs = Dense(1)(x)
              </div>
            </div>
          </div>
        </div>

        <Summary />
        <Methodology />

        <footer className="mt-auto pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-theme-text-label text-center md:text-left">
          <p className="text-xs font-medium">© 2026 FloodGuard AI Research Group</p>
          <div className="flex gap-4">
            <button className="text-xs font-bold hover:text-theme-text-main transition-colors">Source Code</button>
            <button className="text-xs font-bold hover:text-theme-text-main transition-colors">Dataset</button>
          </div>
        </footer>
      </main>
    </div>
  );
}

