import React from 'react';
import { Info, BookOpen, Cpu, Database } from 'lucide-react';

export const Summary: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl border border-theme-border shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="w-5 h-5 text-theme-primary" />
          <h3 className="font-bold text-theme-text-main">Executive Summary</h3>
        </div>
        <p className="text-theme-text-muted text-sm leading-relaxed">
          This project implements a sophisticated time-series forecasting system for flood demand prediction. 
          By leveraging Long Short-Term Memory (LSTM) networks, the model captures long-range temporal 
          dependencies in hydrological data, significantly outperforming traditional linear regression models 
          in non-linear flood scenarios.
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-theme-border shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Database className="w-5 h-5 text-emerald-500" />
          <h3 className="font-bold text-theme-text-main">Dataset Overview</h3>
        </div>
        <p className="text-theme-text-muted text-sm leading-relaxed">
          The model is trained on a multi-variate dataset including rainfall intensity (mm/hr), 
          upstream river levels (m), and soil saturation indices. Data is normalized using 
          Min-Max scaling to ensure optimal convergence during the backpropagation through time (BPTT) phase.
        </p>
      </div>
    </div>
  );
};

export const Methodology: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-2xl border border-theme-border mt-12 shadow-sm">
      <h2 className="text-2xl font-bold text-theme-text-main mb-6 flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-theme-primary" />
        Technical Methodology
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <h4 className="font-bold text-theme-text-main mb-2 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-theme-text-label" />
              LSTM Architecture
            </h4>
            <p className="text-xs text-theme-text-muted leading-relaxed">
              The core architecture consists of an input layer with 3 features, followed by two stacked LSTM layers 
              with 64 units each. A Dropout layer (p=0.2) is implemented to prevent overfitting.
            </p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="prose prose-slate max-w-none">
            <h4 className="text-lg font-bold text-theme-text-main mb-3">Mathematical Foundation</h4>
            <p className="text-sm text-theme-text-muted mb-4">
              The LSTM cell state is regulated by three gates: the forget gate (f_t), the input gate (i_t), 
              and the output gate (o_t). This allows the network to maintain information over long periods, 
              solving the vanishing gradient problem inherent in standard RNNs.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded border border-slate-100 font-mono text-[10px] text-theme-text-muted">
                f_t = σ(W_f · [h_t-1, x_t] + b_f)
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-100 font-mono text-[10px] text-theme-text-muted">
                i_t = σ(W_i · [h_t-1, x_t] + b_i)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
