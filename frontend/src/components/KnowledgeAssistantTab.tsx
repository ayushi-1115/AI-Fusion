import React, { useState } from 'react';
import { Upload, Sparkles, Search, Send, RefreshCw, Database, FileText } from 'lucide-react';

const KnowledgeAssistantTab: React.FC = () => {
  const [kbFiles, setKbFiles] = useState<string[]>(['company_policies.pdf', 'q4_financials.xlsx']);
  const [fileInput, setFileInput] = useState<File | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [ragAnswer, setRagAnswer] = useState<any | null>(null);

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFile = e.target.files[0];
      setKbFiles(prev => [...prev, newFile.name]);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setRagAnswer({
        answer: 'Our policy allows remote work configurations up to three days per week, subject to department supervisor authorization. Reimbursable home office equipment expenses are capped at $500 annually as outlined in Section 4.2 of the policies.',
        citations: [
          { file: 'company_policies.pdf', page: 'Page 8, Section 4.2', snippet: '...employees can request home office subsidies up to $500 max per calendar year...' }
        ]
      });
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">Enterprise Knowledge Assistant (RAG)</h3>
        <p className="text-slate-400 text-sm mb-6">Upload corporate policies, manuals, slide decks, or spreadsheets to index them in the Chroma vector database and get citation-linked answers.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Files Indexing panel */}
          <div className="glass-panel p-6 space-y-4">
            <h4 className="text-sm font-semibold text-slate-200 border-b border-white/5 pb-2">Indexed Documents</h4>
            
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {kbFiles.map((file, idx) => (
                <div key={idx} className="flex justify-between items-center p-2.5 bg-white/3 rounded-lg border border-white/5 text-xs text-slate-300">
                  <span className="truncate max-w-[80%]">{file}</span>
                  <span className="text-[10px] font-bold text-violet-400 uppercase">Indexed</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <input type="file" id="kb-upload" className="hidden" onChange={handleUploadFile} />
              <label htmlFor="kb-upload" className="w-full py-2.5 border border-dashed border-white/10 hover:border-violet-500/30 rounded-xl text-xs text-slate-300 flex items-center justify-center gap-2 cursor-pointer transition">
                <Upload size={14} /> Index New Document
              </label>
            </div>
          </div>

          {/* Semantic Search Panel */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-3 text-slate-500" size={16} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Ask a question across all indexed knowledge..." 
                  className="w-full pl-12 pr-4 py-3 bg-white/3 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50 placeholder-slate-500"
                />
              </div>
              <button type="submit" className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer">
                <Send size={12} /> Search
              </button>
            </form>

            <div className="min-h-[220px]">
              {loading && (
                <div className="h-full flex flex-col items-center justify-center space-y-4 py-12">
                  <RefreshCw size={36} className="animate-spin text-violet-400" />
                  <p className="text-slate-200 font-medium text-xs">Querying dense vector databases and synthesizing context...</p>
                </div>
              )}

              {!ragAnswer && !loading && (
                <div className="h-full border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-12">
                  <Database size={32} className="text-slate-600 mb-4" />
                  <p className="text-slate-400 text-xs">Search results with references will show here.</p>
                </div>
              )}

              {ragAnswer && !loading && (
                <div className="space-y-4 animate-fade-in">
                  {/* Synthesis answer */}
                  <div className="glass-panel p-6 space-y-3">
                    <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                      <Sparkles size={14} className="text-pink-400" /> Synthesis Answer
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">{ragAnswer.answer}</p>
                  </div>

                  {/* Citations block */}
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-slate-400">Sources & Snippets Used</span>
                    {ragAnswer.citations.map((cit: any, idx: number) => (
                      <div key={idx} className="p-4 bg-white/3 rounded-xl border border-white/5 text-xs space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-violet-400">{cit.file}</span>
                          <span className="text-[10px] text-slate-500">{cit.page}</span>
                        </div>
                        <p className="text-slate-400 italic font-mono leading-relaxed bg-black/20 p-2.5 rounded-lg border border-white/5">
                          "{cit.snippet}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeAssistantTab;
