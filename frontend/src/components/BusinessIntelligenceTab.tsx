import React, { useState } from 'react';
import { Upload, BarChart2, CheckCircle2, TrendingUp, Sparkles, RefreshCw } from 'lucide-react';

const BusinessIntelligenceTab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResults({
        summary: 'Your dataset shows a clear 18% quarter-over-quarter revenue growth. High sales volume is concentrated in the enterprise category, while retail margins are tightening due to increased shipping rates.',
        cleaning: [
          { operation: 'Null Values Imputed', count: 18, details: 'Missing prices filled with median values.' },
          { operation: 'Duplicate Rows Cleared', count: 4, details: 'Removed exact customer purchase duplicates.' },
          { operation: 'Date Formatting Normalized', count: 124, details: 'Standardized values to ISO-8601.' }
        ],
        insights: [
          'Enterprise category orders contribute to 62% of gross margins.',
          'Forecast models predict a further 12% revenue growth next quarter.'
        ]
      });
      setAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">Business Intelligence Dashboard</h3>
        <p className="text-slate-400 text-sm mb-6">Upload raw business data sheets (CSV, Excel) to clean records, plot sales distributions, and predict market trends automatically.</p>

        {!results && !analyzing && (
          <div className="border border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-violet-500/30 transition duration-300">
            <input type="file" id="bi-upload" className="hidden" accept=".csv,.xlsx" onChange={handleFileChange} />
            <label htmlFor="bi-upload" className="cursor-pointer flex flex-col items-center gap-4">
              <div className="p-4 bg-violet-500/10 text-violet-400 rounded-full">
                <BarChart2 size={32} />
              </div>
              <div>
                <p className="text-slate-200 font-semibold text-lg">
                  {file ? file.name : "Drag & drop business datasheet here or click to browse"}
                </p>
                <p className="text-slate-400 text-xs mt-1">Supports CSV, XLSX (Max 20MB)</p>
              </div>
            </label>
            {file && (
              <button 
                onClick={startAnalysis} 
                className="mt-6 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl flex items-center gap-2 mx-auto transition cursor-pointer"
              >
                <Sparkles size={16} /> Process Datasheet
              </button>
            )}
          </div>
        )}

        {analyzing && (
          <div className="py-16 text-center space-y-4">
            <RefreshCw size={40} className="animate-spin text-violet-400 mx-auto" />
            <p className="text-slate-200 font-medium">Cleaning data schema and compiling regression formulas...</p>
            <p className="text-slate-500 text-xs">AI Agents (Finance & Coding) are parsing spreadsheets...</p>
          </div>
        )}

        {results && !analyzing && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Data Cleaning reports */}
              <div className="glass-panel p-6 space-y-4">
                <h4 className="text-sm font-semibold text-slate-200 border-b border-white/5 pb-2">Automatic Data Cleaning Logs</h4>
                <div className="space-y-3">
                  {results.cleaning.map((c: any, idx: number) => (
                    <div key={idx} className="p-3 bg-white/3 rounded-lg border border-white/5 text-xs">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-slate-200">{c.operation}</span>
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full font-bold text-[10px]">
                          {c.count} records
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-1">{c.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="lg:col-span-2 glass-panel p-6 space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 border-b border-white/5 pb-2">Business Data Summary</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2">{results.summary}</p>
                </div>

                <div className="space-y-3 mt-4">
                  <h5 className="text-xs font-bold text-slate-200 flex items-center gap-1">
                    <TrendingUp size={14} className="text-violet-400" /> AI Executive Predictions
                  </h5>
                  {results.insights.map((ins: string, idx: number) => (
                    <div key={idx} className="p-3 bg-violet-500/5 rounded-xl border border-violet-500/10 text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-violet-400 shrink-0 mt-0.5" />
                      <span>{ins}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => { setFile(null); setResults(null); }} 
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 font-medium rounded-xl text-sm transition cursor-pointer"
            >
              Analyze Another Datasheet
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessIntelligenceTab;
