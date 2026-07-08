import React, { useState } from 'react';
import { Send, Cpu, Brain, Scale, ShieldAlert, HeartPulse, BookOpen, Code, RefreshCw } from 'lucide-react';

const MultiAgentSystemTab: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [routing, setRouting] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [agentAnswer, setAgentAnswer] = useState<string | null>(null);

  const agents = [
    { id: 'hr', name: 'HR Agent', icon: <Brain size={18} />, color: 'bg-violet-500/10 text-violet-400 border-violet-500/20', desc: 'ATS parser, candidate evaluation, skill metrics.' },
    { id: 'finance', name: 'Finance Agent', icon: <Cpu size={18} />, color: 'bg-pink-500/10 text-pink-400 border-pink-500/20', desc: 'Fraud risk index models, expense grouping logs.' },
    { id: 'legal', name: 'Legal Agent', icon: <Scale size={18} />, color: 'bg-blue-500/10 text-blue-400 border-blue-500/20', desc: 'Agreement reviews, clauses checks, compliance risk board.' },
    { id: 'medical', name: 'Medical Agent', icon: <HeartPulse size={18} />, color: 'bg-rose-500/10 text-rose-400 border-rose-500/20', desc: 'Blood report summarizer, biomarker references check.' },
    { id: 'research', name: 'Research Agent', icon: <BookOpen size={18} />, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', desc: 'Publication synthesis, index metadata, citations generator.' },
    { id: 'coding', name: 'Coding Agent', icon: <Code size={18} />, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20', desc: 'CCN checks, bug flag logs, test harness generators.' }
  ];

  const handleRouteQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setRouting(true);
    setSelectedAgent(null);
    setAgentAnswer(null);

    // Dynamic routing simulation
    let routedTo = 'research';
    let answer = 'Based on the context of Graph Networks, coordinates are clustered using attention metrics.';

    const lowerPrompt = prompt.toLowerCase();
    if (lowerPrompt.includes('resume') || lowerPrompt.includes('job') || lowerPrompt.includes('hr') || lowerPrompt.includes('hire')) {
      routedTo = 'hr';
      answer = 'ATS criteria requires 3+ years experience with cloud metrics. Candidate profile matches 82% of target threshold.';
    } else if (lowerPrompt.includes('money') || lowerPrompt.includes('finance') || lowerPrompt.includes('risk') || lowerPrompt.includes('cost') || lowerPrompt.includes('expense')) {
      routedTo = 'finance';
      answer = 'Fraud classification risk index indicates 8% probability (Low). Assets segment points to Stable.';
    } else if (lowerPrompt.includes('legal') || lowerPrompt.includes('contract') || lowerPrompt.includes('law') || lowerPrompt.includes('clause')) {
      routedTo = 'legal';
      answer = 'Section 4.1 contains standard Delaware jurisdiction choices. High risk highlighted in Section 8 (Limitation of Liability).';
    } else if (lowerPrompt.includes('blood') || lowerPrompt.includes('medical') || lowerPrompt.includes('health') || lowerPrompt.includes('report')) {
      routedTo = 'medical';
      answer = 'Vitamin D deficiency (18 ng/mL) requires 2000 IU supplementations daily. Glucose values are within parameters.';
    } else if (lowerPrompt.includes('code') || lowerPrompt.includes('python') || lowerPrompt.includes('sql') || lowerPrompt.includes('bug')) {
      routedTo = 'coding';
      answer = 'Refactoring line 8 to use parameterized bindings (? placeholder) completely mitigates injection risks.';
    }

    setTimeout(() => {
      setSelectedAgent(routedTo);
      setTimeout(() => {
        setAgentAnswer(answer);
        setRouting(false);
      }, 1000);
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">Multi-Agent AI Coordinator</h3>
        <p className="text-slate-400 text-sm mb-6">Ask any query. The system router will parse the context, analyze intent, and orchestrate execution by sending it to the most relevant domain agent.</p>

        {/* Query Input */}
        <form onSubmit={handleRouteQuery} className="flex gap-2 max-w-3xl mx-auto mb-8">
          <input 
            type="text" 
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Type a query (e.g. 'How do I fix my SQL injection code?', 'Check blood report parameters'...)" 
            className="flex-1 px-4 py-3 bg-white/3 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50 placeholder-slate-500"
          />
          <button type="submit" className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer">
            <Send size={12} /> Route Query
          </button>
        </form>

        {/* Active router animation */}
        {routing && (
          <div className="py-8 text-center space-y-4">
            <RefreshCw size={36} className="animate-spin text-violet-400 mx-auto" />
            <p className="text-slate-200 font-medium text-xs">Router agent is checking query vector embeddings...</p>
            {selectedAgent && (
              <p className="text-emerald-400 font-bold text-xs uppercase tracking-widest animate-pulse">
                Intent recognized! Forwarding to {agents.find(a => a.id === selectedAgent)?.name}...
              </p>
            )}
          </div>
        )}

        {/* Answer Output */}
        {agentAnswer && !routing && (
          <div className="max-w-3xl mx-auto mb-8 animate-fade-in p-6 bg-white/3 rounded-2xl border border-white/5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Coordinator Response</span>
              <span className="text-[10px] px-2 py-0.5 bg-violet-500/10 text-violet-300 rounded font-semibold border border-violet-500/10">
                Processed by: {agents.find(a => a.id === selectedAgent)?.name}
              </span>
            </div>
            <p className="text-slate-200 text-xs leading-relaxed font-medium">{agentAnswer}</p>
          </div>
        )}

        {/* Profiles of all 6 agents */}
        <h4 className="text-sm font-semibold text-slate-200 border-b border-white/5 pb-2 mb-4">Multi-Agent Profiles</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map(agent => (
            <div 
              key={agent.id} 
              className={`glass-panel p-5 border flex flex-col justify-between transition-all duration-300 ${
                selectedAgent === agent.id 
                  ? 'border-violet-500 bg-violet-500/5 shadow-[0_0_15px_rgba(139,92,246,0.15)]' 
                  : 'border-white/5 hover:border-white/10'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-bold text-slate-200">{agent.name}</span>
                  <div className={`p-2 rounded-lg border ${agent.color}`}>
                    {agent.icon}
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{agent.desc}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">LLM Mode: Gemini-1.5-Pro</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                  selectedAgent === agent.id ? 'bg-violet-500/20 text-violet-300' : 'bg-white/5 text-slate-500'
                }`}>
                  {selectedAgent === agent.id ? 'Active Focus' : 'Standby'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MultiAgentSystemTab;
