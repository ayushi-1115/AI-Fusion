import React, { useState } from 'react';
import { Upload, Scale, ShieldAlert, Sparkles, Send, RefreshCw, FileText } from 'lucide-react';

const LegalAnalyzerTab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<any[]>([
    { sender: 'assistant', message: 'Hello! I have completed analyzing your contract. Ask me any questions about specific clauses, liability limitations, or risks.' }
  ]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResults({
        summary: 'This is a standard Software-as-a-Service (SaaS) Agreement. The provider is granting access to their cloud-based platform under subscription terms. Key areas of note include standard intellectual property protection and limited vendor liability limitations.',
        clauses: [
          { name: 'Intellectual Property Rights', type: 'IP Protection', status: 'Standard' },
          { name: 'Limitation of Liability', type: 'Liability Limit', status: 'High Risk' },
          { name: 'Termination for Convenience', type: 'Termination', status: 'Favorable to Provider' }
        ],
        risks: [
          { severity: 'High', description: 'Limitation of liability is capped at 12 months fees paid. In case of a major data breach, this cap may not cover full damages.' },
          { severity: 'Medium', description: 'Termination for convenience requires a 60-day written notice, which may restrict switching flexibility.' },
          { severity: 'Low', description: 'Choice of law is set to Delaware. Standard for US contracts, but could require travel in case of disputes.' }
        ]
      });
      setAnalyzing(false);
    }, 2500);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', message: chatInput };
    setChatHistory(prev => [...prev, userMsg]);
    setChatInput('');

    setTimeout(() => {
      let response = "According to Section 8.2 of the agreement, the limitation of liability does not apply to breaches of confidentiality or IP infringement.";
      if (chatInput.toLowerCase().includes('termination')) {
        response = "Yes, Section 11.3 outlines that either party may terminate this agreement if the other party material breaches and fails to cure within 30 days.";
      }
      setChatHistory(prev => [...prev, { sender: 'assistant', message: response }]);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Legal Document Analyzer</h3>
        <p className="text-slate-400 text-sm mb-6">Upload legal agreements (NDAs, SaaS contracts, employment letters) to summarize, detect risks, and chat with contents.</p>

        {!results && !analyzing && (
          <div className="border border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-violet-500/30 transition duration-300">
            <input type="file" id="legal-upload" className="hidden" accept=".pdf,.docx" onChange={handleFileChange} />
            <label htmlFor="legal-upload" className="cursor-pointer flex flex-col items-center gap-4">
              <div className="p-4 bg-violet-500/10 text-violet-400 rounded-full">
                <Scale size={32} />
              </div>
              <div>
                <p className="text-slate-200 font-semibold text-lg">
                  {file ? file.name : "Drag & drop agreement here or click to browse"}
                </p>
                <p className="text-slate-400 text-xs mt-1">Supports PDF, DOCX (Max 15MB)</p>
              </div>
            </label>
            {file && (
              <button 
                onClick={startAnalysis} 
                className="mt-6 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl flex items-center gap-2 mx-auto transition cursor-pointer"
              >
                <Sparkles size={16} /> Analyze Agreement
              </button>
            )}
          </div>
        )}

        {analyzing && (
          <div className="py-16 text-center space-y-4">
            <RefreshCw size={40} className="animate-spin text-violet-400 mx-auto" />
            <p className="text-slate-200 font-medium">Extracting clauses and analyzing legal language...</p>
            <p className="text-slate-500 text-xs">AI Agents (Legal & Research) are calculating risk scores...</p>
          </div>
        )}

        {results && !analyzing && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            {/* Core details & Risks */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel p-6 space-y-4">
                <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
                  <FileText size={16} className="text-violet-400" /> Executive Summary
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">{results.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Clauses detected */}
                <div className="glass-panel p-6 space-y-4">
                  <h4 className="text-md font-semibold text-slate-200 border-b border-white/5 pb-2">Detected Clauses</h4>
                  <div className="space-y-3">
                    {results.clauses.map((c: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-white/3 rounded-lg border border-white/5 text-xs">
                        <div>
                          <p className="font-semibold text-slate-200">{c.name}</p>
                          <p className="text-slate-400 mt-0.5">{c.type}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          c.status.includes('High') ? 'bg-rose-500/10 text-rose-400' : 'bg-violet-500/10 text-violet-400'
                        }`}>{c.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risk evaluation */}
                <div className="glass-panel p-6 space-y-4">
                  <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
                    <ShieldAlert size={16} className="text-rose-400" /> Contract Risks Identified
                  </h4>
                  <div className="space-y-3">
                    {results.risks.map((r: any, idx: number) => (
                      <div key={idx} className="p-3 bg-white/3 rounded-lg border border-white/5 text-xs">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            r.severity === 'High' ? 'bg-rose-500' : r.severity === 'Medium' ? 'bg-amber-50' : 'bg-emerald-500'
                          }`} />
                          <span className="font-semibold text-slate-200">{r.severity} Severity</span>
                        </div>
                        <p className="text-slate-400 mt-2 leading-relaxed">{r.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => { setFile(null); setResults(null); }} 
                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 font-medium rounded-xl text-sm transition cursor-pointer"
              >
                Analyze Another Contract
              </button>
            </div>

            {/* Document Chatbot */}
            <div className="glass-panel p-6 flex flex-col h-[500px]">
              <h4 className="text-md font-semibold text-slate-200 border-b border-white/5 pb-3 mb-4">Chat with Agreement</h4>
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
                {chatHistory.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-violet-600 text-white rounded-tr-none' 
                        : 'bg-white/5 text-slate-300 rounded-tl-none border border-white/5'
                    }`}>
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendChat} className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput} 
                  onChange={e => setChatInput(e.target.value)} 
                  placeholder="Ask a question about this contract..." 
                  className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50 placeholder-slate-500"
                />
                <button type="submit" className="p-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl transition cursor-pointer">
                  <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LegalAnalyzerTab;
