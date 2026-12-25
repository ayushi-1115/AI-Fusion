import React, { useState } from 'react';
import { HeartPulse, Sparkles, RefreshCw, FileText, AlertCircle } from 'lucide-react';
import { postForm, postJson } from '../utils/api';

const MedicalAnalyzerTab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [medicalText, setMedicalText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const startAnalysis = async () => {
    if (!file && !medicalText.trim()) return;
    setAnalyzing(true);
    setError(null);
    setResults(null);
    try {
      let data: any;
      if (file) {
        const fd = new FormData();
        fd.append('file', file);
        data = await postForm('/modules/medical-analyzer/', fd);
      } else {
        data = await postJson('/modules/medical-analyzer/', { medical_text: medicalText });
      }
      const rawParams = data.bloodParameters || data.parameters || {};
      const parameters = Array.isArray(rawParams)
        ? rawParams
        : Object.entries(rawParams).map(([name, info]: [string, any]) => ({
            name,
            value: info?.value ?? String(info ?? ''),
            reference: info?.reference ?? '—',
            status: info?.status ?? 'Normal',
          }));
      const insights = Array.isArray(data.healthInsights)
        ? data.healthInsights.join(' ')
        : data.explanation || '';

      setResults({
        summary: data.medicalSummary || data.summary || '',
        parameters,
        explanation: insights,
        prescription: data.prescriptionExplanation || data.prescription || '',
      });
    } catch (err: any) {
      setError(err.message || 'Could not reach backend API.');
    } finally {
      setAnalyzing(false);
    }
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

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 mb-4">
            {error}
          </div>
        )}

        {!results && !analyzing && (
          <div className="space-y-4">
            <div className="border border-dashed border-white/10 rounded-2xl p-10 text-center hover:border-violet-500/30 transition duration-300">
              <input type="file" id="medical-upload" className="hidden" accept=".pdf,.docx,.txt" onChange={handleFileChange} />
              <label htmlFor="medical-upload" className="cursor-pointer flex flex-col items-center gap-4">
                <div className="p-4 bg-violet-500/10 text-violet-400 rounded-full">
                  <HeartPulse size={32} />
                </div>
                <div>
                  <p className="text-slate-200 font-semibold text-lg">
                    {file ? file.name : "Drag & drop lab report here or click to browse"}
                  </p>
                  <p className="text-slate-400 text-xs mt-1">Supports PDF, DOCX, TXT (or paste lab report text below)</p>
                </div>
              </label>
            </div>
            <textarea
              value={medicalText}
              onChange={(e) => setMedicalText(e.target.value)}
              placeholder="Or paste lab parameters here (e.g. Hemoglobin: 13.5 g/dL, Vitamin D: 22 ng/mL)..."
              className="w-full h-28 bg-slate-950/70 border border-white/10 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-violet-500/50 resize-none"
            />
            {(file || medicalText.trim()) && (
              <button
                onClick={startAnalysis}
                className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl flex items-center gap-2 mx-auto transition cursor-pointer"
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
