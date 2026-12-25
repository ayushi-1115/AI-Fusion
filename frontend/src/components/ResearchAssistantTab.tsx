import React, { useState } from 'react';
import { Sparkles, BookOpen, Quote, RefreshCw, ChevronLeft, ChevronRight, Copy, Check } from 'lucide-react';
import { postForm, postJson } from '../utils/api';

const ResearchAssistantTab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [paperText, setPaperText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [copiedStyle, setCopiedStyle] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const startAnalysis = async () => {
    if (!file && !paperText.trim()) return;
    setAnalyzing(true);
    setError(null);
    setResults(null);
    setCardIndex(0);
    setFlipped(false);
    try {
      let data: any;
      if (file) {
        const fd = new FormData();
        fd.append('file', file);
        data = await postForm('/modules/research-assistant/', fd);
      } else {
        data = await postJson('/modules/research-assistant/', { paper_text: paperText });
      }
      setResults({
        summary: data.summary || '',
        keywords: Array.isArray(data.keywords) ? data.keywords : [],
        citations: data.citations || {},
        flashcards: Array.isArray(data.flashcards) && data.flashcards.length > 0
          ? data.flashcards
          : [{ question: 'No flashcards returned', answer: 'Try providing more detailed paper text.' }],
      });
    } catch (err: any) {
      setError(err.message || 'Could not reach backend API.');
    } finally {
      setAnalyzing(false);
    }
  };

  const copyCitation = (text: string, style: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStyle(style);
    setTimeout(() => setCopiedStyle(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Research Assistant</h3>
        <p className="text-slate-400 text-sm mb-6">Upload academic research publications to synthesize content, generate flashcards, copy citation formats, and query details.</p>

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 mb-4">
            {error}
          </div>
        )}

        {!results && !analyzing && (
          <div className="space-y-4">
            <div className="border border-dashed border-white/10 rounded-2xl p-10 text-center hover:border-violet-500/30 transition duration-300">
              <input type="file" id="research-upload" className="hidden" accept=".pdf,.docx,.txt" onChange={handleFileChange} />
              <label htmlFor="research-upload" className="cursor-pointer flex flex-col items-center gap-4">
                <div className="p-4 bg-violet-500/10 text-violet-400 rounded-full">
                  <BookOpen size={32} />
                </div>
                <div>
                  <p className="text-slate-200 font-semibold text-lg">
                    {file ? file.name : "Drag & drop research paper here or click to browse"}
                  </p>
                  <p className="text-slate-400 text-xs mt-1">Supports PDF, DOCX, TXT (or paste abstract/text below)</p>
                </div>
              </label>
            </div>
            <textarea
              value={paperText}
              onChange={(e) => setPaperText(e.target.value)}
              placeholder="Or paste paper abstract or text here..."
              className="w-full h-28 bg-slate-950/70 border border-white/10 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-violet-500/50 resize-none"
            />
            {(file || paperText.trim()) && (
              <button
                onClick={startAnalysis}
                className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl flex items-center gap-2 mx-auto transition cursor-pointer"
              >
                <Sparkles size={16} /> Process Publication
              </button>
            )}
          </div>
        )}

        {analyzing && (
          <div className="py-16 text-center space-y-4">
            <RefreshCw size={40} className="animate-spin text-violet-400 mx-auto" />
            <p className="text-slate-200 font-medium">Reading abstract and extracting citations...</p>
            <p className="text-slate-500 text-xs">AI Agents (Research & Coding) are synthesizing paper sections...</p>
          </div>
        )}

        {results && !analyzing && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Paper summary & Keywords */}
              <div className="lg:col-span-2 space-y-6">
                <div className="glass-panel p-6 space-y-4">
                  <h4 className="text-md font-semibold text-slate-200 border-b border-white/5 pb-2">Paper Synthesis</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{results.summary}</p>
                  
                  <div className="pt-2">
                    <p className="text-xs text-slate-400 font-semibold mb-2">Extracted Keywords</p>
                    <div className="flex flex-wrap gap-2">
                      {results.keywords.map((kw: string, idx: number) => (
                        <span key={idx} className="text-xs px-2.5 py-1 bg-violet-500/10 text-violet-300 rounded-md border border-violet-500/5">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Citations generator */}
                <div className="glass-panel p-6 space-y-4">
                  <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
                    <Quote size={16} className="text-violet-400" /> Reference Citations
                  </h4>
                  <div className="space-y-3">
                    {Object.entries(results.citations).map(([style, citation]: any) => (
                      <div key={style} className="p-3 bg-white/3 rounded-lg border border-white/5 flex justify-between items-center gap-4 text-xs">
                        <div>
                          <span className="font-bold text-violet-400 uppercase text-[10px] block mb-1">{style} Style</span>
                          <span className="text-slate-300 italic">{citation}</span>
                        </div>
                        <button 
                          onClick={() => copyCitation(citation, style)} 
                          className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer"
                        >
                          {copiedStyle === style ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Flashcards Panel */}
              <div className="glass-panel p-6 flex flex-col justify-between h-[420px]">
                <div>
                  <h4 className="text-md font-semibold text-slate-200 border-b border-white/5 pb-2 mb-6">AI Study Flashcards</h4>
                  
                  {/* Flippable Card Container */}
                  <div 
                    onClick={() => setFlipped(!flipped)}
                    className="relative w-full h-52 bg-white/3 rounded-2xl border border-white/5 flex items-center justify-center p-6 text-center cursor-pointer transition-all duration-500 preserve-3d"
                  >
                    {!flipped ? (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Question</span>
                        <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                          {results.flashcards[cardIndex].question}
                        </p>
                        <span className="text-[10px] text-slate-500 block pt-4">Click card to reveal answer</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest">Answer</span>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {results.flashcards[cardIndex].answer}
                        </p>
                        <span className="text-[10px] text-slate-500 block pt-4">Click card to see question</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Controls */}
                <div className="flex justify-between items-center mt-6">
                  <button 
                    onClick={() => { setFlipped(false); setCardIndex(prev => Math.max(0, prev - 1)); }} 
                    disabled={cardIndex === 0}
                    className="p-2 hover:bg-white/5 disabled:opacity-30 rounded-xl text-slate-400 transition cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="text-xs text-slate-400">Card {cardIndex + 1} of {results.flashcards.length}</span>
                  <button 
                    onClick={() => { setFlipped(false); setCardIndex(prev => Math.min(results.flashcards.length - 1, prev + 1)); }} 
                    disabled={cardIndex === results.flashcards.length - 1}
                    className="p-2 hover:bg-white/5 disabled:opacity-30 rounded-xl text-slate-400 transition cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            <button 
              onClick={() => { setFile(null); setResults(null); setCardIndex(0); setFlipped(false); }} 
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 font-medium rounded-xl text-sm transition cursor-pointer"
            >
              Analyze Another Publication
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearchAssistantTab;
