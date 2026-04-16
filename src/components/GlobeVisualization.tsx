import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { LocationData } from '../types';
import { cn } from '../lib/utils';
import { MapPin, Info } from 'lucide-react';

interface GlobeVisualizationProps {
  locations: LocationData[];
  selectedLocationId: string | null;
  onLocationSelect: (id: string) => void;
}

export const GlobeVisualization: React.FC<GlobeVisualizationProps> = ({ 
  locations, 
  selectedLocationId, 
  onLocationSelect 
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [rotation, setRotation] = useState<[number, number]>([0, -30]);
  const highestRiskLocation = [...locations].sort((a, b) => b.riskScore - a.riskScore)[0];

  useEffect(() => {
    if (!svgRef.current) return;

    const container = svgRef.current.parentElement;
    if (!container) return;
    
    const width = container.clientWidth;
    const height = Math.min(width, 400);
    const sensitivity = 75;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    svg.selectAll('*').remove();

    const projection = d3.geoOrthographic()
      .scale(Math.min(width, height) / 2.1)
      .center([0, 0])
      .rotate([rotation[0], rotation[1]])
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    // Background circle
    svg.append('circle')
      .attr('fill', '#f8fafc')
      .attr('stroke', '#e2e8f0')
      .attr('stroke-width', '0.5')
      .attr('cx', width / 2)
      .attr('cy', height / 2)
      .attr('r', projection.scale());

    // Load world data
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then((data: any) => {
      const countries = topojson.feature(data, data.objects.countries) as any;

      // Draw countries
      svg.append('g')
        .selectAll('path')
        .data(countries.features)
        .enter()
        .append('path')
        .attr('d', path)
        .attr('fill', '#cbd5e1')
        .attr('stroke', '#fff')
        .attr('stroke-width', '0.5')
        .style('opacity', 0.8);

      // Draw locations
      const markers = svg.append('g')
        .selectAll('circle')
        .data(locations)
        .enter()
        .append('circle')
        .attr('cx', (d: LocationData) => {
          const coords = projection([d.lng, d.lat]);
          return coords ? coords[0] : 0;
        })
        .attr('cy', (d: LocationData) => {
          const coords = projection([d.lng, d.lat]);
          return coords ? coords[1] : 0;
        })
        .attr('r', (d: LocationData) => d.id === selectedLocationId ? 8 : 5)
        .attr('fill', (d: LocationData) => {
          if (d.status === 'critical') return '#ef4444';
          if (d.status === 'warning') return '#f59e0b';
          return '#3b82f6';
        })
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .style('cursor', 'pointer')
        .style('display', (d: LocationData) => {
          const gdistance = d3.geoDistance([d.lng, d.lat], [-rotation[0], -rotation[1]]);
          return gdistance > Math.PI / 2 ? 'none' : 'inline';
        })
        .on('click', (event, d: LocationData) => {
          onLocationSelect(d.id);
        });

      // Pulse animation for critical location
      if (highestRiskLocation) {
        const pulse = () => {
          svg.selectAll('.pulse').remove();
          const coords = projection([highestRiskLocation.lng, highestRiskLocation.lat]);
          if (coords && d3.geoDistance([highestRiskLocation.lng, highestRiskLocation.lat], [-rotation[0], -rotation[1]]) <= Math.PI / 2) {
            svg.append('circle')
              .attr('class', 'pulse')
              .attr('cx', coords[0])
              .attr('cy', coords[1])
              .attr('r', 5)
              .attr('fill', 'none')
              .attr('stroke', '#ef4444')
              .attr('stroke-width', 2)
              .transition()
              .duration(2000)
              .attr('r', 20)
              .style('opacity', 0)
              .on('end', pulse);
          }
        };
        pulse();
      }
    });

    // Drag behavior
    const drag = d3.drag<SVGSVGElement, unknown>()
      .on('drag', (event) => {
        const rotate = projection.rotate();
        const k = sensitivity / projection.scale();
        setRotation([
          rotate[0] + event.dx * k,
          rotate[1] - event.dy * k
        ]);
      });

    svg.call(drag as any);

  }, [rotation, locations, selectedLocationId]);

  return (
    <div className="bg-white border border-theme-border rounded-xl p-6 shadow-sm flex flex-col items-center relative overflow-hidden">
      <div className="w-full flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-theme-text-main flex items-center gap-2">
          <MapPin className="w-4 h-4 text-theme-primary" />
          Global Risk Monitor
        </h3>
        <div className="flex gap-2">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-theme-text-label">STABLE</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-[10px] font-bold text-theme-text-label">CRITICAL</span>
          </div>
        </div>
      </div>

      <div className="relative cursor-move">
        <svg ref={svgRef} className="mx-auto" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full h-full rounded-full shadow-[inset_0_0_50px_rgba(0,0,0,0.05)]" />
      </div>

      <div className="w-full mt-6 space-y-4">
        {highestRiskLocation && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Highest Risk Detected</p>
                <h4 className="text-sm font-bold text-red-900">{highestRiskLocation.name}</h4>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Confidence</p>
                <p className="text-sm font-bold text-red-900">{(highestRiskLocation.confidence * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="w-full bg-red-200 h-1 rounded-full overflow-hidden">
              <div 
                className="bg-red-600 h-full transition-all duration-1000" 
                style={{ width: `${highestRiskLocation.riskScore}%` }} 
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          {locations.map(loc => (
            <button
              key={loc.id}
              onClick={() => onLocationSelect(loc.id)}
              className={cn(
                "p-3 rounded-lg border text-left transition-all",
                selectedLocationId === loc.id 
                  ? "bg-blue-50 border-theme-primary" 
                  : "bg-white border-slate-100 hover:border-slate-200"
              )}
            >
              <p className="text-[10px] font-bold text-theme-text-label uppercase truncate">{loc.name}</p>
              <p className="text-xs font-bold text-theme-text-main">{loc.riskScore}% Risk</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
