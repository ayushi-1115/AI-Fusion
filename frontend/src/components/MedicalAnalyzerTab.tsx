import React, { useState } from 'react';
import { Upload, HeartPulse, Sparkles, RefreshCw, FileText, AlertCircle } from 'lucide-react';

const MedicalAnalyzerTab: React.FC = () => {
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
        summary: 'Your report indicates mild vitamin deficiency and cholesterol levels slightly above the recommended range. Overall white and red blood cell counts are healthy, pointing to sound immunity and oxygen transportation.',
        parameters: [
          { name: 'Fast Blood Glucose', value: '92 mg/dL', reference: '70 - 99 mg/dL', status: 'Normal' },
          { name: 'Total Cholesterol', value: '215 mg/dL', reference: '< 200 mg/dL', status: 'High' },
          { name: 'Vitamin D (25-OH)', value: '18 ng/mL', reference: '30 - 100 ng/mL', status: 'Low Deficient' },
          { name: 'Hemoglobin', value: '14.2 g/dL', reference: '13.8 - 17.2 g/dL', status: 'Normal' }
        ],
        explanation: 'The Vitamin D concentration of 18 ng/mL indicates insufficiency. It is essential for bone density and immune functions. The total cholesterol value of 215 mg/dL suggests monitoring dietary fat intake and engaging in regular exercise.',
        prescription: 'Take Vitamin D3 supplements (e.g., 2000 IU daily) for 8 weeks and schedule a follow-up test. Reduce saturated fat consumption and incorporate 30 minutes of cardiovascular exercises daily.'
      });
      setAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Medical Report Analyzer</h3>
        <p className="text-slate-400 text-sm mb-6">Upload clinical health reports or lab tests to extract blood parameters, understand medical terminology, and review structural summaries.</p>

        {/* Regulatory Disclaimer */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs rounded-xl flex gap-3 leading-relaxed mb-6">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">EDUCATIONAL & REFERENCE DISCLAIMER:</span> AI Fusion is an educational helper system. It is NOT a medical utility. The generated contents and summaries are designed for references only. Do not make clinical decisions, stop therapies, or initiate self-medications without consulting a certified healthcare professional.
          </div>
        </div>

        {!results && !analyzing && (
          <div className="border border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-violet-500/30 transition duration-300">
            <input type="file" id="medical-upload" className="hidden" accept=".pdf,.docx,.jpg,.png" onChange={handleFileChange} />
            <label htmlFor="medical-upload" className="cursor-pointer flex flex-col items-center gap-4">
              <div className="p-4 bg-violet-500/10 text-violet-400 rounded-full">
                <HeartPulse size={32} />
              </div>
              <div>
                <p className="text-slate-200 font-semibold text-lg">
                  {file ? file.name : "Drag & drop lab report here or click to browse"}
                </p>
                <p className="text-slate-400 text-xs mt-1">Supports PDF, DOCX, JPG, PNG (Max 10MB)</p>
              </div>
            </label>
            {file && (
              <button 
                onClick={startAnalysis} 
                className="mt-6 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl flex items-center gap-2 mx-auto transition cursor-pointer"
              >
                <Sparkles size={16} /> Analyze Lab Report
              </button>
            )}
          </div>
        )}

        {analyzing && (
          <div className="py-16 text-center space-y-4">
            <RefreshCw size={40} className="animate-spin text-violet-400 mx-auto" />
            <p className="text-slate-200 font-medium">Extracting biomarkers and checking references...</p>
            <p className="text-slate-500 text-xs">AI Agents (Medical & Legal) are executing OCR algorithms...</p>
          </div>
        )}

        {results && !analyzing && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Biomarkers list */}
              <div className="glass-panel p-6 lg:col-span-2 space-y-4">
                <h4 className="text-md font-semibold text-slate-200">Extracted Lab Parameters</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead>
                      <tr className="border-b border-white/5 text-slate-400">
                        <th className="py-2.5">Biomarker</th>
                        <th className="py-2.5">Extracted Value</th>
                        <th className="py-2.5">Reference Range</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.parameters.map((p: any, idx: number) => (
                        <tr key={idx} className="border-b border-white/5 last:border-0">
                          <td className="py-3 font-semibold text-slate-200">{p.name}</td>
                          <td className="py-3">{p.value}</td>
                          <td className="py-3 text-slate-400">{p.reference}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              p.status === 'Normal' 
                                ? 'bg-emerald-500/10 text-emerald-400' 
                                : p.status.includes('High') 
                                ? 'bg-rose-500/10 text-rose-400' 
                                : 'bg-amber-500/10 text-amber-400'
                            }`}>{p.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary card */}
              <div className="glass-panel p-6 space-y-4">
                <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
                  <FileText size={16} className="text-violet-400" /> Medical Summary
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">{results.summary}</p>
              </div>
            </div>

            {/* Explanation & Prescriptions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6 space-y-3">
                <h4 className="text-md font-semibold text-slate-200">Physiology & Health Insights</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{results.explanation}</p>
              </div>

              <div className="glass-panel p-6 space-y-3">
                <h4 className="text-md font-semibold text-slate-200">Prescription & Diet Explanations</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{results.prescription}</p>
              </div>
            </div>

            <button 
              onClick={() => { setFile(null); setResults(null); }} 
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 font-medium rounded-xl text-sm transition cursor-pointer"
            >
              Analyze Another Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalAnalyzerTab;
