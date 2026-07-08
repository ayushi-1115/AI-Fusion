import React, { useState } from 'react';
import { Shield, Users, Activity, Settings, Plus, Trash2, Cpu } from 'lucide-react';

const AdminPanelTab: React.FC = () => {
  const [users, setUsers] = useState([
    { id: '1', name: 'Alice Smith', email: 'alice@aifusion.com', role: 'Administrator', docs: 12, cost: '$24.80' },
    { id: '2', name: 'Bob Johnson', email: 'bob@aifusion.com', role: 'Staff User', docs: 4, cost: '$8.20' },
    { id: '3', name: 'Charlie Lee', email: 'charlie@company.com', role: 'Enterprise User', docs: 45, cost: '$124.50' }
  ]);

  const [rateLimit, setRateLimit] = useState('60'); // requests/min

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold font-display text-slate-100 mb-2">Platform Administration Console</h3>
        <p className="text-slate-400 text-sm mb-6">Manage roles, audit tokens consumption, adjust rate boundaries, and monitor real-time system activities logs.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Management */}
          <div className="glass-panel p-6 lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                <Users size={16} className="text-violet-400" /> User & Role Directories
              </h4>
              <button className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-xs flex items-center gap-1 cursor-pointer transition">
                <Plus size={12} /> Invite Member
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead>
                  <tr className="border-b border-white/5 text-slate-400">
                    <th className="py-2.5">Name</th>
                    <th className="py-2.5">Role</th>
                    <th className="py-2.5">Documents</th>
                    <th className="py-2.5">AI Cost</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-b border-white/5 last:border-0">
                      <td className="py-3">
                        <div className="font-semibold text-slate-200">{u.name}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{u.email}</div>
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 bg-violet-500/10 text-violet-400 rounded text-[10px] font-bold">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3">{u.docs} files</td>
                      <td className="py-3 font-semibold">{u.cost}</td>
                      <td className="py-3 text-right">
                        <button 
                          onClick={() => handleDeleteUser(u.id)}
                          className="p-1.5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded-lg transition cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* System Settings & Telemetry */}
          <div className="space-y-6">
            {/* System variables */}
            <div className="glass-panel p-6 space-y-4">
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5 border-b border-white/5 pb-2">
                <Settings size={16} className="text-pink-400" /> Platform Thresholds
              </h4>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Global Rate Limit (req/min)</label>
                  <input 
                    type="number" 
                    value={rateLimit}
                    onChange={e => setRateLimit(e.target.value)}
                    className="w-full px-4 py-2 bg-white/3 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Default Model Context Limit</label>
                  <select className="w-full px-4 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500/50">
                    <option>Standard: 8k Tokens limit</option>
                    <option>Expanded: 32k Tokens limit</option>
                    <option>Ultra: 128k Tokens limit</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Logging stream */}
            <div className="glass-panel p-6 space-y-4 h-[220px] flex flex-col">
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5 border-b border-white/5 pb-2">
                <Activity size={16} className="text-emerald-400" /> System Action Stream
              </h4>
              <div className="flex-1 overflow-y-auto font-mono text-[9px] text-slate-400 space-y-2 bg-black/30 p-3 rounded-lg border border-white/5">
                <div>[12:04:12] INFO: cel_worker: Queueing document checkup task for resume.pdf</div>
                <div>[12:04:15] SUCCESS: cel_worker: ATS analysis completed for user uuid-104</div>
                <div>[12:05:01] WARNING: api_gateway: Client IP 192.168.1.14 approach 80% limit</div>
                <div>[12:05:12] INFO: chroma_db: Created dense embeddings for pdf_policies.pdf</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanelTab;
