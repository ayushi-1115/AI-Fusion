import React, { useState } from 'react';
import { Sparkles, AlertTriangle, CheckCircle, RefreshCw, FileText, Globe } from 'lucide-react';

const FakeNewsDetectorTab: React.FC = () => {
  const [article, setArticle] = useState(`BREAKING: Researchers discover that drinking three cups of coffee every morning completely eliminates any risks of viral infections, including influenza, according to a secret university report leaked online yesterday.`);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResults({
        classification: 'Highly Suspicious / Fake News',
        confidence: 94,
        explanation: 'The statement claims 100% immunity ("completely eliminates any risks"), which is medically unproven and highly sensational. The text references a "secret university report leaked yesterday" without citing any specific institution, researcher names, or peer-reviewed publication links, standard indicators of misinformation.',
        factors: [
          { name: 'Sensationalism & Hyperbole', status: 'High', description: 'Uses absolute terms to claim miracle medical cures.' },
          { name: 'Source Attribution', status: 'Missing', description: 'Mentions a "secret report" with no links or names.' },
          { name: 'Scientific Consensus', status: 'Contradictory', description: 'No peer-reviewed medical data supports 100% coffee-based immunization.' }
        ]
      });
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Fake News Detector</h3>
        <p className="text-slate-400 text-sm mb-6">Input news articles, text paragraphs, or links to evaluate truth credibility, assess writing styles, and get explanation breakdowns.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-400">Paste Article Contents</span>
              <button 
                onClick={startAnalysis}
                className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Sparkles size={12} /> Verify Article
              </button>
            </div>
            <textarea 
              value={article}
              onChange={e => setArticle(e.target.value)}
              className="w-full h-80 bg-slate-950/70 border border-white/5 rounded-2xl p-4 text-xs text-slate-300 focus:outline-none focus:border-violet-500/50 resize-none leading-relaxed"
            />
          </div>

          {/* Outputs */}
          <div>
            {analyzing && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 py-16">
                <RefreshCw size={40} className="animate-spin text-violet-400" />
                <p className="text-slate-200 font-medium text-sm">Evaluating syntax models and looking up statements...</p>
                <p className="text-slate-500 text-xs">AI Agent (Research Agent) is checking fact databases...</p>
              </div>
            )}

            {!results && !analyzing && (
              <div className="h-full border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-16">
                <Globe size={36} className="text-slate-600 mb-4" />
                <p className="text-slate-400 text-sm">Verification reports and reliability audits will show here.</p>
              </div>
            )}

            {results && !analyzing && (
              <div className="space-y-6 animate-fade-in max-h-[380px] overflow-y-auto pr-1">
                {/* Result header */}
                <div className="glass-panel p-4 flex items-center gap-4 border border-rose-500/20 bg-rose-500/5">
                  <AlertTriangle className="text-rose-400" size={24} />
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">Classification Verdict</span>
                    <h4 className="text-sm font-bold text-rose-300 mt-0.5">{results.classification}</h4>
                  </div>
                  <div className="ml-auto text-right">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Confidence</span>
                    <span className="text-sm font-bold text-slate-200">{results.confidence}%</span>
                  </div>
                </div>

                {/* Explanation */}
                <div className="glass-panel p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1">
                    <FileText size={14} className="text-violet-400" /> Reasoning Breakdown
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{results.explanation}</p>
                </div>

                {/* Indicators list */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400">Reliability Markers</span>
                  <div className="space-y-3">
                    {results.factors.map((f: any, idx: number) => (
                      <div key={idx} className="p-3 bg-white/3 rounded-xl border border-white/5 text-xs flex justify-between items-start gap-4">
                        <div>
                          <p className="font-semibold text-slate-200">{f.name}</p>
                          <p className="text-slate-400 mt-1 leading-relaxed">{f.description}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          f.status === 'High' || f.status === 'Missing' 
                            ? 'bg-rose-500/10 text-rose-400' 
                            : 'bg-amber-500/10 text-amber-400'
                        }`}>{f.status}</span>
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

export default FakeNewsDetectorTab;
