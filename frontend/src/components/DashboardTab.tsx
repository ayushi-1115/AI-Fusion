import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Activity, Brain, CreditCard, Database, Cpu, TrendingUp } from 'lucide-react';

Chart.register(...registerables);

const DashboardTab: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [
              {
                label: 'API Tokens Used (M)',
                data: [1.2, 1.9, 3.2, 5.1, 4.8, 7.2, 8.9],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                fill: true,
                tension: 0.4,
              },
              {
                label: 'Costs Saved ($)',
                data: [120, 240, 480, 720, 810, 1100, 1420],
                borderColor: '#ec4899',
                backgroundColor: 'rgba(236, 72, 153, 0.1)',
                fill: true,
                tension: 0.4,
              }
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                labels: {
                  color: '#94a3b8',
                  font: {
                    family: 'Plus Jakarta Sans'
                  }
                }
              }
            },
            scales: {
              x: {
                grid: {
                  color: 'rgba(255, 255, 255, 0.05)'
                },
                ticks: { color: '#94a3b8' }
              },
              y: {
                grid: {
                  color: 'rgba(255, 255, 255, 0.05)'
                },
                ticks: { color: '#94a3b8' }
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 glass-panel-hover flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400 font-medium">Total AI Requests</p>
            <h3 className="text-3xl font-bold font-display mt-2">1,248</h3>
            <span className="text-xs text-emerald-400 flex items-center gap-1 mt-2">
              <TrendingUp size={12} /> +12.5% this week
            </span>
          </div>
          <div className="p-3 bg-violet-500/10 text-violet-400 rounded-xl">
            <Brain size={24} />
          </div>
        </div>

        <div className="glass-panel p-6 glass-panel-hover flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400 font-medium">Estimated Token Savings</p>
            <h3 className="text-3xl font-bold font-display mt-2">32.4M</h3>
            <span className="text-xs text-emerald-400 flex items-center gap-1 mt-2">
              <TrendingUp size={12} /> +8.3% this week
            </span>
          </div>
          <div className="p-3 bg-pink-500/10 text-pink-400 rounded-xl">
            <Cpu size={24} />
          </div>
        </div>

        <div className="glass-panel p-6 glass-panel-hover flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400 font-medium">Active Multi-Agents</p>
            <h3 className="text-3xl font-bold font-display mt-2">6 / 6</h3>
            <span className="text-xs text-slate-400 flex items-center gap-1 mt-2">
              All systems operational
            </span>
          </div>
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
            <Database size={24} />
          </div>
        </div>

        <div className="glass-panel p-6 glass-panel-hover flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400 font-medium">API Tokens Cost</p>
            <h3 className="text-3xl font-bold font-display mt-2">$24.58</h3>
            <span className="text-xs text-emerald-400 flex items-center gap-1 mt-2">
              Within allocated budget
            </span>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <CreditCard size={24} />
          </div>
        </div>
      </div>

      {/* Main chart & activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 lg:col-span-2">
          <h4 className="text-lg font-semibold font-display mb-4 text-slate-200">AI Platform Telemetry</h4>
          <div className="h-80">
            <canvas ref={chartRef} />
          </div>
        </div>

        <div className="glass-panel p-6">
          <h4 className="text-lg font-semibold font-display mb-4 text-slate-200">Recent Activity</h4>
          <div className="space-y-4">
            <div className="flex gap-4 items-start pb-3 border-b border-white/5">
              <div className="p-2 bg-pink-500/10 text-pink-400 rounded-lg mt-0.5">
                <Activity size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200">Resume Parsed Successfully</p>
                <p className="text-xs text-slate-400 mt-0.5">ATS Score: 85% computed for resume_v2.pdf</p>
                <span className="text-[10px] text-slate-500 block mt-1">2 mins ago</span>
              </div>
            </div>

            <div className="flex gap-4 items-start pb-3 border-b border-white/5">
              <div className="p-2 bg-violet-500/10 text-violet-400 rounded-lg mt-0.5">
                <Activity size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200">Medical Report Analyzed</p>
                <p className="text-xs text-slate-400 mt-0.5">Discovered glucose values out of range</p>
                <span className="text-[10px] text-slate-500 block mt-1">1 hour ago</span>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg mt-0.5">
                <Activity size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200">Financial Risk Computed</p>
                <p className="text-xs text-slate-400 mt-0.5">Expense clustering segmentation updated</p>
                <span className="text-[10px] text-slate-500 block mt-1">3 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;
