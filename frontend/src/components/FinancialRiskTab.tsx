import React, { useState } from 'react';
import { Sparkles, TrendingUp, AlertTriangle, PieChart, RefreshCw, BarChart2 } from 'lucide-react';

const FinancialRiskTab: React.FC = () => {
  const [income, setIncome] = useState('85000');
  const [debts, setDebts] = useState('12000');
  const [creditHistory, setCreditHistory] = useState('good');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResults({
        riskScore: 24, // low risk percentage
        classification: 'Low Credit Risk',
        segmentation: 'Premium Conservative Spender',
        details: [
          { category: 'Monthly Income', amount: '$7,083', pct: 100 },
          { category: 'Debt Payments', amount: '$1,000', pct: 14 },
          { category: 'Discretionary Expense Limit', amount: '$2,450', pct: 34 }
        ],
        alerts: [
          'Strong history of credit payments matches stable income constraints.',
          'Keep credit utilization under 20% to maintain current tier.'
        ]
      });
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Financial Risk Predictor</h3>
        <p className="text-slate-400 text-sm mb-6">Estimate credit risk probability, identify fraud anomalies, classify customer segments, and review automated expense limit recommendations.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Inputs */}
          <div className="glass-panel p-6 space-y-4">
            <h4 className="text-sm font-semibold text-slate-200 border-b border-white/5 pb-2">Risk Scoring Inputs</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Annual Personal Income ($)</label>
                <input 
                  type="number" 
                  value={income}
                  onChange={e => setIncome(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/3 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Total Outstanding Debts ($)</label>
                <input 
                  type="number" 
                  value={debts}
                  onChange={e => setDebts(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/3 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Historical Credit Performance</label>
                <select 
                  value={creditHistory}
                  onChange={e => setCreditHistory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50"
                >
                  <option value="excellent">Excellent - No missed payments</option>
                  <option value="good">Good - Minor delays</option>
                  <option value="fair">Fair - Several late repayments</option>
                  <option value="poor">Poor - Defaulter status</option>
                </select>
              </div>
            </div>

            <button 
              onClick={startAnalysis}
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles size={12} /> Compute Risk Metrics
            </button>
          </div>

          {/* Outputs */}
          <div className="lg:col-span-2 min-h-[300px]">
            {analyzing && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 py-20">
                <RefreshCw size={40} className="animate-spin text-violet-400" />
                <p className="text-slate-200 font-medium text-sm">Running regression trees and cluster algorithms...</p>
                <p className="text-slate-500 text-xs">AI Agent (Finance Agent) is aggregating scoring thresholds...</p>
              </div>
            )}

            {!results && !analyzing && (
              <div className="h-full border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-20">
                <BarChart2 size={36} className="text-slate-600 mb-4" />
                <p className="text-slate-400 text-sm">Credit risk matrix, classification output, and segmentations will populate here.</p>
              </div>
            )}

            {results && !analyzing && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Gauge */}
                  <div className="glass-panel p-6 flex flex-col items-center justify-center text-center">
                    <span className="text-xs text-slate-400 font-medium mb-4">Risk Probability Index</span>
                    <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-white/5">
                      <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin-slow"></div>
                      <span className="text-3xl font-extrabold text-white">{results.riskScore}%</span>
                    </div>
                    <span className="text-xs text-emerald-400 font-bold mt-4 uppercase tracking-wider">{results.classification}</span>
                  </div>

                  {/* Customer Segment */}
                  <div className="glass-panel p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Behavioral Analytics</span>
                      <h4 className="text-lg font-bold font-display text-slate-200 mt-2">{results.segmentation}</h4>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        Classified in this category based on low debt ratio, high savings buffers, and conservative spending trends.
                      </p>
                    </div>
                    <div className="p-3 bg-white/3 rounded-xl border border-white/5 mt-4 text-xs text-slate-300">
                      <span className="font-semibold text-violet-300">Cluster Status:</span> Stable Assets Growth
                    </div>
                  </div>
                </div>

                {/* Expense Allocation */}
                <div className="glass-panel p-6 space-y-4">
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <PieChart size={14} className="text-pink-400" /> Income-to-Debt Expense Analysis
                  </h4>
                  <div className="space-y-3">
                    {results.details.map((det: any, idx: number) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-300">{det.category}</span>
                          <span className="text-slate-200">{det.amount}</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-violet-500 to-pink-500 h-full" style={{ width: `${det.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialRiskTab;
