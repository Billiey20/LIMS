import React, { useState, useEffect } from 'react';
import { SpaceDashboard, Security, PeopleAlt, Warning, LocalOffer, Save, Edit, AccessTime, Inventory, PersonAdd, Badge, VpnKey, Block, Search, FilterList, Close, Group } from '@mui/icons-material';
import api from '../../lib/api';

export default function AdminDashboard() {
  const [summaries, setSummaries] = useState({ users: 0, alerts: 0, lowStock: 0 });
  const [users, setUsers] = useState([]);
  const [tests, setTests] = useState([]);
  const [timeRules, setTimeRules] = useState([]);
  const [stock, setStock] = useState([]);

  // Modals & Edits
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userFormData, setUserFormData] = useState({ first_name: '', last_name: '', email: '', password: '', role_name: 'lab_staff' });
  const [submitUserLoading, setSubmitUserLoading] = useState(false);
  const [editingTestId, setEditingTestId] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editingRuleId, setEditingRuleId] = useState(null);
  const [editRuleData, setEditRuleData] = useState({ ideal: 0, warn: 0, alert: 0 });
  const [editingStockId, setEditingStockId] = useState(null);
  const [editStockData, setEditStockData] = useState({ warn: 0, alert: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [uRes, tRes, actRes, stkRes, alertRes] = await Promise.all([
        api.get('/users'),
        api.get('/tests'),
        api.get('/settings/activities'),
        api.get('/settings/stock'),
        api.get('/dashboard/alerts')
      ]);
      setUsers(uRes.data || []);
      setTests(tRes.data || []);
      setTimeRules(actRes.data || []);
      setStock(stkRes.data || []);
      
      const alertsData = alertRes.data || [];
      const stockAlerts = alertsData.filter(a => a.id.startsWith('stock-'));
      
      setSummaries({
        users: (uRes.data || []).length,
        alerts: alertsData.filter(a => !a.id.startsWith('stock-')).length,
        lowStock: stockAlerts.length
      });
    } catch (err) {
      console.error('Failed to load admin data:', err);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSubmitUserLoading(true);
    try {
      await api.post('/users', userFormData);
      alert('User created successfully.');
      setIsUserModalOpen(false);
      setUserFormData({ first_name: '', last_name: '', email: '', password: '', role_name: 'lab_staff' });
      fetchData();
    } catch (err) {
      alert('Error creating user.');
    } finally {
      setSubmitUserLoading(false);
    }
  };

  const handleSavePrice = async (id) => {
    try {
      await api.patch(`/tests/${id}`, { price: Number(editPrice) });
      setEditingTestId(null);
      fetchData(); 
    } catch (err) {
      alert('Error updating price');
    }
  };

  const handleSaveRule = async (event_type) => {
    try {
      await api.patch(`/settings/activities/${event_type}`, { 
        ideal_time_mins: Number(editRuleData.ideal), 
        warning_time_mins: Number(editRuleData.warn), 
        alert_time_mins: Number(editRuleData.alert) 
      });
      setEditingRuleId(null);
      fetchData();
    } catch (err) {
      alert('Error updating rule');
    }
  };

  const handleSaveStock = async (id) => {
    try {
      await api.patch(`/settings/stock/${id}`, { 
        warning_level: Number(editStockData.warn), 
        alert_level: Number(editStockData.alert) 
      });
      setEditingStockId(null);
      fetchData();
    } catch (err) {
      alert('Error updating stock rule');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <SpaceDashboard className="text-primary" />
            Admin Dashboard & Settings
          </h1>
          <p className="text-slate-500 text-sm mt-1">Unified command center for users, pricing, SLA rules, and inventory tracking.</p>
        </div>
      </div>

      {/* Top Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Users</span>
            <PeopleAlt className="text-blue-500" fontSize="small" />
          </div>
          <span className="text-3xl font-bold">{summaries.users}</span>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/30 dark:bg-red-900/10 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-red-700 dark:text-red-400 text-sm font-medium">Security & SLA Alerts</span>
            <Warning className="text-red-500" fontSize="small" />
          </div>
          <span className="text-3xl font-bold text-red-600">{summaries.alerts}</span>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/30 dark:bg-amber-900/10 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-amber-700 dark:text-amber-400 text-sm font-medium">Stock Warnings</span>
            <Inventory className="text-amber-500" fontSize="small" />
          </div>
          <span className="text-3xl font-bold text-amber-600">{summaries.lowStock}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User Management */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col max-h-[500px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
             <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
               <Group fontSize="small" className="text-primary" /> User Management
             </h3>
             <button onClick={() => setIsUserModalOpen(true)} className="bg-[#055b38] text-white px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 hover:bg-[#044a2d]">
               <PersonAdd fontSize="small" /> Create User
             </button>
          </div>
          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 flex-1">
             {users.map(u => (
               <div key={u.id} className="p-4 flex justify-between items-center text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-slate-100 text-[#055b38] flex items-center justify-center font-bold text-sm dark:bg-slate-800">
                        {u.first_name?.[0] || ''}{u.last_name?.[0] || ''}
                     </div>
                     <div>
                        <p className="font-bold text-slate-900 dark:text-white">{u.first_name} {u.last_name}</p>
                        <p className="text-xs text-slate-500">{u.email} • <span className="capitalize">{(u.role || '').replace('_', ' ')}</span></p>
                     </div>
                  </div>
                  <div className="text-right">
                     <span className="w-2 mx-auto h-2 rounded-full bg-emerald-500 inline-block mr-2"></span>
                     <button className="text-slate-400 hover:text-amber-500 transition-colors p-1"><Block fontSize="small" /></button>
                  </div>
               </div>
             ))}
          </div>
        </div>

        {/* Activity Time Rules (SLA) */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col max-h-[500px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
             <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
               <AccessTime fontSize="small" className="text-primary" /> Activity Time Manager (SLA Rules)
             </h3>
          </div>
          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 flex-1">
             {timeRules.map(rule => (
               <div key={rule.event_type} className="p-4 text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold text-slate-900 dark:text-white capitalize">{rule.event_type.replace('_', ' ')} Workflow Item</p>
                    {editingRuleId !== rule.event_type && (
                      <button onClick={() => { setEditingRuleId(rule.event_type); setEditRuleData({ ideal: rule.ideal_time_mins, warn: rule.warning_time_mins, alert: rule.alert_time_mins }); }} className="text-slate-400 hover:text-primary"><Edit fontSize="small" /></button>
                    )}
                  </div>
                  {editingRuleId === rule.event_type ? (
                    <div className="flex items-center gap-2 mt-2 bg-slate-50 dark:bg-slate-800 p-2 rounded border border-slate-200 dark:border-slate-700">
                      <div className="flex-1"><label className="text-[10px] uppercase text-slate-500 block">Ideal (m)</label><input type="number" value={editRuleData.ideal} onChange={e=>setEditRuleData({...editRuleData, ideal:e.target.value})} className="w-full text-xs p-1 border rounded"/></div>
                      <div className="flex-1"><label className="text-[10px] uppercase text-slate-500 block">Warn (m)</label><input type="number" value={editRuleData.warn} onChange={e=>setEditRuleData({...editRuleData, warn:e.target.value})} className="w-full text-xs p-1 border rounded"/></div>
                      <div className="flex-1"><label className="text-[10px] uppercase text-slate-500 block">Alert (m)</label><input type="number" value={editRuleData.alert} onChange={e=>setEditRuleData({...editRuleData, alert:e.target.value})} className="w-full text-xs p-1 border rounded"/></div>
                      <div className="flex items-end pb-0.5 space-x-1">
                        <button onClick={() => handleSaveRule(rule.event_type)} className="bg-[#055b38] text-white px-2 py-1 rounded text-xs">Save</button>
                        <button onClick={() => setEditingRuleId(null)} className="text-xs text-slate-500">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-4 text-xs mt-1">
                      <span className="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded">Ideal: {rule.ideal_time_mins}m</span>
                      <span className="text-amber-600 bg-amber-50 dark:bg-amber-900/30 px-2 py-1 rounded">Warning: {rule.warning_time_mins}m</span>
                      <span className="text-red-600 bg-red-50 dark:bg-red-900/30 px-2 py-1 rounded">Critical: {rule.alert_time_mins}m</span>
                    </div>
                  )}
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Full Width Panels below */}
      
      {/* Pricing Manager Panel (Full Width) */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
         <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
            <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <LocalOffer fontSize="small" className="text-primary" /> Lab Tests Pricing Manager
            </h3>
            <span className="text-xs text-slate-500 font-semibold">{tests.length} tests active</span>
         </div>
         <div className="overflow-y-auto max-h-[400px] divide-y divide-slate-100 dark:divide-slate-800">
            {tests.length === 0 ? <div className="p-8 text-center text-sm">Loading tests...</div> : 
              tests.map(test => (
                <div key={test.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex justify-between items-center text-sm">
                   <div className="flex-1 pr-4">
                      <p className="font-semibold">{test.code} - {test.name}</p>
                      <p className="text-xs text-slate-500">{test.department?.name || 'General'}</p>
                   </div>
                   <div className="flex items-center gap-3">
                      {editingTestId === test.id ? (
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400 font-bold">KSh</span>
                          <input type="number" value={editPrice} onChange={e => setEditPrice(e.target.value)} className="w-24 px-2 py-1 text-sm border border-[#055b38] rounded text-right font-bold" />
                          <button onClick={() => handleSavePrice(test.id)} className="p-1 px-2 bg-[#055b38] text-white rounded text-xs font-bold">Save</button>
                          <button onClick={() => setEditingTestId(null)} className="text-xs text-slate-500">Cancel</button>
                        </div>
                      ) : (
                        <>
                          <span className="font-bold w-16 text-right">KSh {test.price?.toLocaleString() || '0'}</span>
                          <button onClick={() => { setEditingTestId(test.id); setEditPrice(test.price?.toString() || '0'); }} className="p-1.5 text-slate-400 hover:text-primary"><Edit fontSize="small" /></button>
                        </>
                      )}
                   </div>
                </div>
              ))
            }
         </div>
      </div>

      {/* Stock Warning Levels Panel (Full Width) */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col mb-10">
         <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
            <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Inventory fontSize="small" className="text-primary" /> Stock Warning Configurations
            </h3>
         </div>
         <div className="overflow-y-auto max-h-[400px] divide-y divide-slate-100 dark:divide-slate-800">
            {stock.map(item => (
              <div key={item.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex justify-between items-center text-sm">
                 <div className="flex-1 pr-4">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-500">Current Stock: <span className="font-bold text-slate-800 dark:text-slate-300">{item.quantity} {item.unit}</span></p>
                 </div>
                 <div className="flex items-center gap-3">
                    {editingStockId === item.id ? (
                      <div className="flex items-center gap-2">
                        <label className="text-xs text-slate-500">Warn at:</label>
                        <input type="number" value={editStockData.warn} onChange={e => setEditStockData({...editStockData, warn: e.target.value})} className="w-16 px-1 py-1 text-xs border rounded text-center" />
                        <label className="text-xs text-slate-500">Alert at:</label>
                        <input type="number" value={editStockData.alert} onChange={e => setEditStockData({...editStockData, alert: e.target.value})} className="w-16 px-1 py-1 text-xs border rounded text-center" />
                        <button onClick={() => handleSaveStock(item.id)} className="p-1 px-2 bg-[#055b38] text-white rounded text-xs font-bold">Save</button>
                        <button onClick={() => setEditingStockId(null)} className="text-xs text-slate-500">Cancel</button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-end gap-1 mr-2 text-xs">
                        <span className="text-amber-600 bg-amber-50 px-2 rounded">Warning Level: {item.warning_level}</span>
                        <span className="text-red-600 bg-red-50 px-2 rounded">Critical Level: {item.alert_level}</span>
                      </div>
                    )}
                    {editingStockId !== item.id && (
                      <button onClick={() => { setEditingStockId(item.id); setEditStockData({ warn: item.warning_level, alert: item.alert_level }); }} className="p-1.5 text-slate-400 hover:text-primary"><Edit fontSize="small" /></button>
                    )}
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Modals placed outside layout flow */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md border border-slate-200 animate-in zoom-in-95">
            <div className="flex justify-between items-center p-4 border-b bg-slate-50 rounded-t-2xl">
              <h3 className="font-bold text-[#055b38]">Create User</h3>
              <button onClick={() => setIsUserModalOpen(false)}><Close fontSize="small"/></button>
            </div>
            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-semibold text-slate-500 block">First Name</label><input required className="w-full border rounded p-2 text-sm" value={userFormData.first_name} onChange={e=>setUserFormData({...userFormData, first_name: e.target.value})} /></div>
                <div><label className="text-xs font-semibold text-slate-500 block">Last Name</label><input required className="w-full border rounded p-2 text-sm" value={userFormData.last_name} onChange={e=>setUserFormData({...userFormData, last_name: e.target.value})} /></div>
              </div>
              <div><label className="text-xs font-semibold text-slate-500 block">Email</label><input required type="email" className="w-full border rounded p-2 text-sm" value={userFormData.email} onChange={e=>setUserFormData({...userFormData, email: e.target.value})} /></div>
              <div><label className="text-xs font-semibold text-slate-500 block">Temp Password</label><input required type="password" className="w-full border rounded p-2 text-sm" value={userFormData.password} onChange={e=>setUserFormData({...userFormData, password: e.target.value})} /></div>
              <div><label className="text-xs font-semibold text-slate-500 block">System Role</label>
                <select className="w-full border rounded p-2 text-sm" value={userFormData.role_name} onChange={e=>setUserFormData({...userFormData, role_name: e.target.value})}>
                  {['admin','reception','lab_staff','billing','dispatch'].map(r=><option key={r} value={r}>{r.replace('_',' ')}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-4"><button type="submit" className="bg-[#055b38] text-white px-4 py-2 rounded text-sm font-semibold">{submitUserLoading ? 'Wait...' : 'Create'}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
