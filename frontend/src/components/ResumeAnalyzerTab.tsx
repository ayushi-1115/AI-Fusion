import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';

const ResumeAnalyzerTab: React.FC = () => {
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
        atsScore: 84,
        parsedSkills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'CI/CD'],
        improvements: [
          'Quantify achievements in your Senior Engineer role (e.g., "reduced latency by 30%").',
          'Add a professional summary at the beginning targeting lead positions.',
          'Include keywords like "System Architecture" and "Multi-threading" to match lead engineer JD.'
        ],
        jobMatch: {
          title: 'Senior Full Stack AI Developer',
          percentage: 89,
        },
        skillGaps: ['LangChain', 'Vector Databases (Chroma/FAISS)', 'PyTorch'],
        interviewQuestions: [
          'How do you design a distributed RAG pipeline with high data ingestion throughput?',
          'Explain how you would handle race conditions in Django background Celery tasks.',
          'Describe a challenging memory leak issue you resolved in a React monorepo.'
        ]
      });
      setAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Resume & ATS Analyzer</h3>
        <p className="text-slate-400 text-sm mb-6">Upload your resume to check ATS compatibility, match job specifications, and prepare for interviews.</p>

        {!results && !analyzing && (
          <div className="border border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-violet-500/30 transition duration-300">
            <input type="file" id="resume-upload" className="hidden" accept=".pdf,.docx" onChange={handleFileChange} />
            <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center gap-4">
              <div className="p-4 bg-violet-500/10 text-violet-400 rounded-full">
                <Upload size={32} />
              </div>
              <div>
                <p className="text-slate-200 font-semibold text-lg">
                  {file ? file.name : "Drag & drop resume here or click to browse"}
                </p>
                <p className="text-slate-400 text-xs mt-1">Supports PDF, DOCX (Max 10MB)</p>
              </div>
            </label>
            {file && (
              <button 
                onClick={startAnalysis} 
                className="mt-6 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl flex items-center gap-2 mx-auto transition cursor-pointer"
              >
                <Sparkles size={16} /> Analyze Resume
              </button>
            )}
          </div>
        )}

        {analyzing && (
          <div className="py-16 text-center space-y-4">
            <RefreshCw size={40} className="animate-spin text-violet-400 mx-auto" />
            <p className="text-slate-200 font-medium">Extracting content and running ATS comparisons...</p>
            <p className="text-slate-500 text-xs">AI Agents (HR & Reviewer) are evaluating skills...</p>
          </div>
        )}

        {results && !analyzing && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* ATS Circle */}
              <div className="glass-panel p-6 flex flex-col items-center justify-center text-center">
                <span className="text-sm text-slate-400 font-medium mb-4">ATS Compatibility Score</span>
                <div className="relative w-36 h-36 flex items-center justify-center rounded-full border-4 border-white/5">
                  <div className="absolute inset-0 rounded-full border-4 border-violet-500 border-t-transparent animate-spin-slow"></div>
                  <span className="text-4xl font-extrabold font-display text-white">{results.atsScore}%</span>
                </div>
                <span className="text-xs text-emerald-400 mt-4 flex items-center gap-1 font-medium">
                  <CheckCircle size={12} /> Excellent Match Potential
                </span>
              </div>

              {/* Match Card */}
              <div className="glass-panel p-6 flex flex-col justify-between md:col-span-2">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-pink-500/10 text-pink-400 rounded-full">Target Alignment</span>
                  <h4 className="text-xl font-bold font-display text-slate-100 mt-3">{results.jobMatch.title}</h4>
                  <p className="text-sm text-slate-400 mt-2">
                    Your skills and professional experience match {results.jobMatch.percentage}% of the core requirements for this profile category.
                  </p>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2.5 mt-4 overflow-hidden">
                  <div className="bg-gradient-to-r from-violet-500 to-pink-500 h-full rounded-full" style={{ width: `${results.jobMatch.percentage}%` }}></div>
                </div>
              </div>
            </div>

            {/* Detailed sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6 space-y-4">
                <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
                  <Sparkles size={16} className="text-violet-400" /> Parsed Skill Profile
                </h4>
                <div className="flex flex-wrap gap-2">
                  {results.parsedSkills.map((skill: string, idx: number) => (
                    <span key={idx} className="text-xs px-3 py-1.5 bg-violet-500/5 text-violet-300 border border-violet-500/10 rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>

                <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2 pt-2">
                  <AlertTriangle size={16} className="text-amber-400" /> Skill Gaps Identified
                </h4>
                <div className="flex flex-wrap gap-2">
                  {results.skillGaps.map((gap: string, idx: number) => (
                    <span key={idx} className="text-xs px-3 py-1.5 bg-amber-500/5 text-amber-300 border border-amber-500/15 rounded-lg">
                      {gap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-6 space-y-4">
                <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
                  <CheckCircle size={16} className="text-emerald-400" /> Recommended Enhancements
                </h4>
                <ul className="space-y-3">
                  {results.improvements.map((imp: string, idx: number) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-1.5 shrink-0" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interview Question Generator */}
            <div className="glass-panel p-6">
              <h4 className="text-md font-semibold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
                <Sparkles size={16} className="text-pink-400" /> AI Generated Interview Questions
              </h4>
              <div className="space-y-3">
                {results.interviewQuestions.map((q: string, idx: number) => (
                  <div key={idx} className="p-4 bg-white/3 rounded-xl border border-white/5 text-xs text-slate-300 leading-relaxed font-medium">
                    <span className="text-violet-400 mr-2">Q{idx+1}:</span> {q}
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => { setFile(null); setResults(null); }} 
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 font-medium rounded-xl text-sm transition cursor-pointer"
            >
              Analyze Another Resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzerTab;
