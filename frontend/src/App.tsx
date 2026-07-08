import React, { useState } from 'react';
import DashboardTab from './components/DashboardTab';
import ResumeAnalyzerTab from './components/ResumeAnalyzerTab';
import LegalAnalyzerTab from './components/LegalAnalyzerTab';
import MedicalAnalyzerTab from './components/MedicalAnalyzerTab';
import ResearchAssistantTab from './components/ResearchAssistantTab';
import CodeReviewerTab from './components/CodeReviewerTab';
import FinancialRiskTab from './components/FinancialRiskTab';
import FakeNewsDetectorTab from './components/FakeNewsDetectorTab';
import KnowledgeAssistantTab from './components/KnowledgeAssistantTab';
import BusinessIntelligenceTab from './components/BusinessIntelligenceTab';
import MultiAgentSystemTab from './components/MultiAgentSystemTab';
import AdminPanelTab from './components/AdminPanelTab';
import PricingTab from './components/PricingTab';

import { 
  LayoutDashboard, FileText, Scale, HeartPulse, BookOpen, Code, 
  TrendingUp, Globe, Database, BarChart3, Users, Settings, Brain, Menu, X, CreditCard
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'resume', name: 'Resume Analyzer', icon: <FileText size={18} /> },
    { id: 'legal', name: 'Legal Analyzer', icon: <Scale size={18} /> },
    { id: 'medical', name: 'Medical Analyzer', icon: <HeartPulse size={18} /> },
    { id: 'research', name: 'Research Assistant', icon: <BookOpen size={18} /> },
    { id: 'code', name: 'Code Reviewer', icon: <Code size={18} /> },
    { id: 'finance', name: 'Financial Risk', icon: <TrendingUp size={18} /> },
    { id: 'fakenews', name: 'Fake News Detector', icon: <Globe size={18} /> },
    { id: 'rag', name: 'Knowledge Base (RAG)', icon: <Database size={18} /> },
    { id: 'bi', name: 'Business Intelligence', icon: <BarChart3 size={18} /> },
    { id: 'agents', name: 'Multi-Agent System', icon: <Brain size={18} /> },
    { id: 'admin', name: 'Admin Console', icon: <Users size={18} /> },
    { id: 'pricing', name: 'Pricing & Billing', icon: <CreditCard size={18} /> },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardTab />;
      case 'resume': return <ResumeAnalyzerTab />;
      case 'legal': return <LegalAnalyzerTab />;
      case 'medical': return <MedicalAnalyzerTab />;
      case 'research': return <ResearchAssistantTab />;
      case 'code': return <CodeReviewerTab />;
      case 'finance': return <FinancialRiskTab />;
      case 'fakenews': return <FakeNewsDetectorTab />;
      case 'rag': return <KnowledgeAssistantTab />;
      case 'bi': return <BusinessIntelligenceTab />;
      case 'agents': return <MultiAgentSystemTab />;
      case 'admin': return <AdminPanelTab />;
      case 'pricing': return <PricingTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0b0f19] text-[#f8fafc] overflow-hidden">
      {/* Sidebar */}
      <aside className={`glass-panel border-y-0 border-l-0 rounded-none h-screen transition-all duration-300 flex flex-col justify-between shrink-0 z-20 ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}>
        <div className="flex-1 flex flex-col min-h-0">
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-5 border-b border-white/5">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="p-2 bg-gradient-to-tr from-violet-600 to-pink-500 rounded-xl text-white shadow-lg">
                <Brain size={20} />
              </div>
              {sidebarOpen && (
                <span className="font-display font-extrabold text-base tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  AI FUSION
                </span>
              )}
            </div>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer"
            >
              {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition duration-200 cursor-pointer ${
                  activeTab === item.id 
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/10' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/3'
                }`}
              >
                <span className={activeTab === item.id ? 'text-white' : 'text-slate-400'}>
                  {item.icon}
                </span>
                {sidebarOpen && <span className="truncate">{item.name}</span>}
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5 bg-black/10">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center font-bold text-violet-300 font-display shadow-inner">
              SA
            </div>
            {sidebarOpen && (
              <div>
                <p className="text-xs font-bold text-slate-200 truncate">Senior Architect</p>
                <p className="text-[10px] text-slate-500 truncate">active_tier@enterprise</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0b0f19]/30 backdrop-blur-md shrink-0 z-10">
          <h2 className="font-display font-extrabold text-lg text-slate-100 uppercase tracking-wider">
            {menuItems.find(item => item.id === activeTab)?.name}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-bold uppercase tracking-wider animate-pulse-slow">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> Systems Operational
            </div>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-white/5 transition">
              <Settings size={14} />
            </div>
          </div>
        </header>

        {/* Dynamic content canvas */}
        <main className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <div className="max-w-6xl mx-auto">
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
