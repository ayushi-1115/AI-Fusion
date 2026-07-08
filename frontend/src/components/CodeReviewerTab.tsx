import React, { useState } from 'react';
import { Sparkles, Code, Bug, ShieldAlert, FileText, CheckCircle, RefreshCw } from 'lucide-react';

const CodeReviewerTab: React.FC = () => {
  const [codeInput, setCodeInput] = useState(`import sqlite3

def get_user_details(user_id):
    conn = sqlite3.connect('users.db')
    cursor = conn.cursor()
    
    # Query with risk of injection
    query = "SELECT * FROM profiles WHERE id = '" + user_id + "'"
    cursor.execute(query)
    
    return cursor.fetchone()`);
  
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResults({
        complexity: {
          cyclomatic: 3,
          rating: 'Good',
          explanation: 'Low complexity. Standard database connection function.'
        },
        bugs: [
          { line: 5, severity: 'Medium', message: 'Connection is not closed if an exception is raised in fetchone(). Use context managers (with statement).' }
        ],
        security: [
          { line: 8, severity: 'High', message: 'SQL Injection vulnerability detected. Concatenating user_id parameters directly into raw SQL. Use parameterized queries.' }
        ],
        refactored: `import sqlite3

def get_user_details(user_id):
    # Fixed: Use context managers for automatic connections & cursor closures
    with sqlite3.connect('users.db') as conn:
        cursor = conn.cursor()
        
        # Fixed: Use parameterized queries to eliminate SQL Injection risks
        query = "SELECT * FROM profiles WHERE id = ?"
        cursor.execute(query, (user_id,))
        
        return cursor.fetchone()`,
        unitTest: `import unittest
from unittest.mock import MagicMock, patch
from main import get_user_details

class TestGetUserDetails(unittest.TestCase):
    @patch('sqlite3.connect')
    def test_get_user_details_returns_row(self, mock_connect):
        mock_conn = MagicMock()
        mock_cursor = MagicMock()
        mock_cursor.fetchone.returnVar = ('Alice', 'Developer')
        mock_conn.cursor.return_value = mock_cursor
        mock_connect.return_value = mock_conn

        result = get_user_details('uuid-123')
        self.assertIsNotNone(result)
        mock_cursor.execute.assert_called_with("SELECT * FROM profiles WHERE id = ?", ('uuid-123',))`
      });
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">AI Code Reviewer</h3>
        <p className="text-slate-400 text-sm mb-6">Analyze Python, Javascript, Go, or Rust source files to flag bugs, highlight security issues, estimate complexity, and generate unit tests.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Source Input */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-400">Input Source Code</span>
              <button 
                onClick={startAnalysis} 
                className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Sparkles size={12} /> Run Code Review
              </button>
            </div>
            <textarea 
              value={codeInput}
              onChange={e => setCodeInput(e.target.value)}
              className="w-full h-[380px] bg-slate-950/70 border border-white/5 rounded-2xl p-4 text-xs font-mono text-emerald-400 focus:outline-none focus:border-violet-500/50 resize-none leading-relaxed"
            />
          </div>

          {/* Results Output */}
          <div className="min-h-[400px]">
            {analyzing && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 py-20">
                <RefreshCw size={40} className="animate-spin text-violet-400" />
                <p className="text-slate-200 font-medium text-sm">Evaluating complexity & scanning security flags...</p>
                <p className="text-slate-500 text-xs">AI Agent (Coding Agent) is designing unit test classes...</p>
              </div>
            )}

            {!results && !analyzing && (
              <div className="h-full border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center p-8 py-20">
                <Code size={36} className="text-slate-600 mb-4" />
                <p className="text-slate-400 text-sm">Review recommendations will show here after analysis completes.</p>
              </div>
            )}

            {results && !analyzing && (
              <div className="space-y-6 animate-fade-in max-h-[420px] overflow-y-auto pr-1">
                {/* Statistics */}
                <div className="glass-panel p-4 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Cyclomatic Complexity</span>
                    <span className="text-lg font-bold text-slate-200">{results.complexity.cyclomatic} (Complexity CCN)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Complexity Rating</span>
                    <span className="text-lg font-bold text-emerald-400">{results.complexity.rating}</span>
                  </div>
                </div>

                {/* Bug logs */}
                <div className="glass-panel p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Bug size={14} className="text-amber-400" /> Issues & Security Anomalies
                  </h4>
                  {results.security.map((sec: any, idx: number) => (
                    <div key={idx} className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-xl text-xs flex gap-2">
                      <ShieldAlert size={14} className="text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-rose-300">Security Warning (Line {sec.line}):</p>
                        <p className="text-slate-300 mt-1 leading-relaxed">{sec.message}</p>
                      </div>
                    </div>
                  ))}
                  {results.bugs.map((bug: any, idx: number) => (
                    <div key={idx} className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-xs flex gap-2">
                      <Bug size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-amber-300">Logic Issue (Line {bug.line}):</p>
                        <p className="text-slate-300 mt-1 leading-relaxed">{bug.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Refactored Code */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400">Refactored Clean Code</span>
                  <pre className="p-4 bg-slate-950/70 border border-white/5 rounded-2xl text-xs font-mono text-violet-300 leading-relaxed overflow-x-auto">
                    {results.refactored}
                  </pre>
                </div>

                {/* Generated Test Case */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400">Generated Unit Tests</span>
                  <pre className="p-4 bg-slate-950/70 border border-white/5 rounded-2xl text-xs font-mono text-pink-300 leading-relaxed overflow-x-auto">
                    {results.unitTest}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeReviewerTab;
