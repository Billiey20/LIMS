import React, { useState, useEffect } from 'react';
import { SpaceDashboard, Security, PeopleAlt, Warning, LocalOffer, Save, Edit, AccessTime, Inventory, PersonAdd, Badge, VpnKey, Block, Search, FilterList, Close, Group } from '@mui/icons-material';
import api from '../../lib/api';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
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
    setLoading(true);
    try {
      const results = await Promise.allSettled([
        api.get('/users'),
        api.get('/tests'),
        api.get('/settings/activities'),
        api.get('/settings/stock'),
        api.get('/dashboard/alerts')
      ]);
      
      const uRes = results[0].status === 'fulfilled' ? results[0].value.data || [] : [];
      const tRes = results[1].status === 'fulfilled' ? results[1].value.data || [] : [];
      const actRes = results[2].status === 'fulfilled' ? results[2].value.data || [] : [];
      const stkRes = results[3].status === 'fulfilled' ? results[3].value.data || [] : [];
      const alertRes = results[4].status === 'fulfilled' ? results[4].value.data || [] : [];
      
      setUsers(uRes);
      setTests(tRes);
      setTimeRules(actRes);
      setStock(stkRes);
      
      const stockAlerts = alertRes.filter(a => a.id && a.id.startsWith('stock-'));
      
      setSummaries({
        users: uRes.length,
        alerts: alertRes.filter(a => a.id && !a.id.startsWith('stock-')).length,
        lowStock: stockAlerts.length
      });
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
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
      alert('Error creating user. Check console.');
      console.error(err);
    } finally {
      setSubmitUserLoading(false);
    }
  };

  const handleSavePrice = async (id, e) => {
    e.stopPropagation();
    try {
      await api.patch(`/tests/${id}`, { price: Number(editPrice) });
      setEditingTestId(null);
      fetchData(); 
    } catch (err) {
      alert('Error updating price');
    }
  };

  const handleSaveRule = async (event_type, e) => {
    e.stopPropagation();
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
      console.error(err);
    }
  };

  const handleSaveStock = async (id, e) => {
    e.stopPropagation();
    try {
      await api.patch(`/settings/stock/${id}`, { 
        warning_level: Number(editStockData.warn), 
        alert_level: Number(editStockData.alert) 
      });
      setEditingStockId(null);
      fetchData();
    } catch (err) {
      alert('Error updating stock rule');
      console.error(err);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <SpaceDashboard className="text-[#055b38]" />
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
          <span className="text-3xl font-bold">{loading ? '-' : summaries.users}</span>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/30 dark:bg-red-900/10 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-red-700 dark:text-red-400 text-sm font-medium">Security & SLA Alerts</span>
            <Warning className="text-red-500" fontSize="small" />
          </div>
          <span className="text-3xl font-bold text-red-600">{loading ? '-' : summaries.alerts}</span>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/30 dark:bg-amber-900/10 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-amber-700 dark:text-amber-400 text-sm font-medium">Stock Warnings</span>
            <Inventory className="text-amber-500" fontSize="small" />
          </div>
          <span className="text-3xl font-bold text-amber-600">{loading ? '-' : summaries.lowStock}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User Management */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col max-h-[500px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
             <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
               <Group fontSize="small" className="text-[#055b38]" /> User Management
             </h3>
             <button onClick={() => setIsUserModalOpen(true)} className="bg-[#055b38] text-white px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 hover:bg-[#044a2d] shadow-sm">
               <PersonAdd fontSize="small" /> Create User
             </button>
          </div>
          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 flex-1">
             {loading && users.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">Loading users...</div> : null}
             {!loading && users.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">No users found.</div> : null}
             {users.map(u => (
               <div key={u.id} className="p-4 flex justify-between items-center text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-[#055b38] flex items-center justify-center font-bold text-sm">
                        {u.first_name?.[0] || ''}{u.last_name?.[0] || ''}
                     </div>
                     <div>
                        <p className="font-bold text-slate-900 dark:text-white">{u.first_name} {u.last_name}</p>
                        <p className="text-xs text-slate-500">{u.email} • <span className="capitalize">{(u.role || '').replace('_', ' ')}</span></p>
                     </div>
                  </div>
                  <div className="text-right flex items-center">
                     <span className="w-2 mx-auto h-2 rounded-full bg-emerald-500 inline-block mr-3"></span>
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
               <AccessTime fontSize="small" className="text-[#055b38]" /> Activity Time Manager (SLA Rules)
             </h3>
             <span className="text-xs text-slate-500 font-semibold">{timeRules.length} tracked</span>
          </div>
          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 flex-1">
             {loading && timeRules.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">Loading rules...</div> : null}
             {!loading && timeRules.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">No SLA tracking rules found in database.</div> : null}
             
             {timeRules.map(rule => (
               <div 
                 key={rule.event_type} 
                 onClick={() => { 
                   if (editingRuleId !== rule.event_type) {
                     setEditingRuleId(rule.event_type); 
                     setEditRuleData({ ideal: rule.ideal_time_mins, warn: rule.warning_time_mins, alert: rule.alert_time_mins }); 
                   }
                 }} 
                 className={`p-4 text-sm transition-colors group ${editingRuleId === rule.event_type ? 'bg-slate-50 dark:bg-slate-800/50 cursor-default' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer'}`}
               >
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold text-slate-900 dark:text-white capitalize flex items-center gap-2">
                      {rule.event_type.replace(/_/g, ' ')} Workflow Item
                    </p>
                    {editingRuleId !== rule.event_type && (
                      <span className="text-slate-400 group-hover:text-[#055b38] flex items-center gap-1 text-xs font-semibold">
                        <Edit fontSize="small" /> Edit Thresholds
                      </span>
                    )}
                  </div>
                  
                  {editingRuleId === rule.event_type ? (
                    <div className="flex items-center gap-2 mt-3 bg-white dark:bg-slate-800 p-3 rounded-lg border border-[#055b38]/30 shadow-sm" onClick={e => e.stopPropagation()}>
                      <div className="flex-1">
                        <label className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">Ideal Time (m)</label>
                        <input type="number" min="0" value={editRuleData.ideal} onChange={e=>setEditRuleData({...editRuleData, ideal:e.target.value})} className="w-full text-sm p-1.5 border rounded outline-none focus:border-[#055b38]"/>
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] uppercase font-bold text-amber-600 block mb-1">Warning At (m)</label>
                        <input type="number" min="0" value={editRuleData.warn} onChange={e=>setEditRuleData({...editRuleData, warn:e.target.value})} className="w-full text-sm p-1.5 border rounded outline-none focus:border-[#055b38]"/>
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] uppercase font-bold text-red-600 block mb-1">Critical At (m)</label>
                        <input type="number" min="0" value={editRuleData.alert} onChange={e=>setEditRuleData({...editRuleData, alert:e.target.value})} className="w-full text-sm p-1.5 border rounded outline-none focus:border-[#055b38]"/>
                      </div>
                      <div className="flex items-end pb-0.5 space-x-2 ml-2">
                        <button onClick={(e) => handleSaveRule(rule.event_type, e)} className="bg-[#055b38] text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-[#044a2d]">Save</button>
                        <button onClick={(e) => { e.stopPropagation(); setEditingRuleId(null); }} className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-2">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-4 text-xs mt-2">
                      <span className="text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full font-semibold border border-emerald-100 dark:border-emerald-800 shadow-sm">Target: {rule.ideal_time_mins}m</span>
                      <span className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-2.5 py-1 rounded-full font-semibold border border-amber-100 dark:border-amber-800 shadow-sm">Warns at: {rule.warning_time_mins}m</span>
                      <span className="text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30 px-2.5 py-1 rounded-full font-semibold border border-red-100 dark:border-red-800 shadow-sm">Alerts at: {rule.alert_time_mins}m</span>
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
              <LocalOffer fontSize="small" className="text-[#055b38]" /> Lab Tests Pricing Manager
            </h3>
            <span className="text-xs text-slate-500 font-semibold">{tests.length} tests loaded</span>
         </div>
         <div className="overflow-y-auto max-h-[400px] divide-y divide-slate-100 dark:divide-slate-800">
            {loading && tests.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">Loading tests database...</div> : null}
            {!loading && tests.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">No lab tests found. Configure tests to see them here.</div> : null}
            
            {tests.map(test => (
              <div 
                key={test.id} 
                onClick={() => {
                  if (editingTestId !== test.id) {
                    setEditingTestId(test.id); 
                    setEditPrice(test.price?.toString() || '0');
                  }
                }}
                className={`p-4 flex justify-between items-center text-sm transition-colors group ${editingTestId === test.id ? 'bg-slate-50 dark:bg-slate-800/50 cursor-default' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer'}`}
              >
                 <div className="flex-1 pr-4">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{test.code} - {test.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{test.department?.name || 'General Laboratory'}</p>
                 </div>
                 <div className="flex items-center gap-3">
                    {editingTestId === test.id ? (
                      <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-lg border border-[#055b38]/30 shadow-sm" onClick={e => e.stopPropagation()}>
                        <span className="text-slate-500 font-bold text-xs">KSh</span>
                        <input type="number" min="0" value={editPrice} onChange={e => setEditPrice(e.target.value)} className="w-24 px-2 py-1.5 text-sm border border-slate-300 dark:border-slate-600 rounded outline-none focus:border-[#055b38] text-right font-bold" />
                        <button onClick={(e) => handleSavePrice(test.id, e)} className="px-4 py-1.5 bg-[#055b38] text-white rounded text-xs font-bold hover:bg-[#044a2d]">Save</button>
                        <button onClick={(e) => { e.stopPropagation(); setEditingTestId(null); }} className="text-xs font-semibold text-slate-500 px-2 py-1 hover:text-slate-700">Cancel</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-lg text-slate-900 dark:text-white w-24 text-right">KSh {test.price?.toLocaleString() || '0'}</span>
                        <span className="text-slate-300 group-hover:text-[#055b38] transition-colors flex items-center font-semibold text-xs gap-1">
                          <Edit fontSize="small" /> Edit Price
                        </span>
                      </div>
                    )}
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Stock Warning Levels Panel (Full Width) */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col mb-10">
         <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
            <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Inventory fontSize="small" className="text-[#055b38]" /> Stock Warning Configurations
            </h3>
            <span className="text-xs text-slate-500 font-semibold">{stock.length} inventory items</span>
         </div>
         <div className="overflow-y-auto max-h-[400px] divide-y divide-slate-100 dark:divide-slate-800">
            {loading && stock.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">Loading inventory tracking items...</div> : null}
            {!loading && stock.length === 0 ? <div className="p-8 text-center text-sm text-slate-500">No inventory items found. Add items to stock to configure warnings.</div> : null}

            {stock.map(item => (
              <div 
                key={item.id} 
                onClick={() => { 
                  if (editingStockId !== item.id) {
                    setEditingStockId(item.id); 
                    setEditStockData({ warn: item.warning_level, alert: item.alert_level }); 
                  }
                }}
                className={`p-4 flex justify-between items-center text-sm transition-colors group ${editingStockId === item.id ? 'bg-slate-50 dark:bg-slate-800/50 cursor-default' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer'}`}
              >
                 <div className="flex-1 pr-4">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{item.name}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Current Stock: <span className={`font-bold px-2 py-0.5 rounded-full ${item.quantity <= item.alert_level ? 'bg-red-100 text-red-700' : item.quantity <= item.warning_level ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>
                        {item.quantity} {item.unit}
                      </span>
                    </p>
                 </div>
                 <div className="flex items-center gap-3">
                    {editingStockId === item.id ? (
                      <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-2 rounded-lg border border-[#055b38]/30 shadow-sm" onClick={e => e.stopPropagation()}>
                        <div className="flex flex-col items-center">
                          <label className="text-[10px] font-bold text-amber-600 uppercase mb-1">Warn if Below</label>
                          <input type="number" min="0" value={editStockData.warn} onChange={e => setEditStockData({...editStockData, warn: e.target.value})} className="w-20 px-2 py-1.5 text-sm border rounded text-center outline-none focus:border-[#055b38]" />
                        </div>
                        <div className="flex flex-col items-center">
                          <label className="text-[10px] font-bold text-red-600 uppercase mb-1">Critical if Below</label>
                          <input type="number" min="0" value={editStockData.alert} onChange={e => setEditStockData({...editStockData, alert: e.target.value})} className="w-20 px-2 py-1.5 text-sm border rounded text-center outline-none focus:border-[#055b38]" />
                        </div>
                        <div className="flex flex-col gap-1 ml-2">
                          <button onClick={(e) => handleSaveStock(item.id, e)} className="px-4 py-1 bg-[#055b38] text-white rounded text-xs font-bold hover:bg-[#044a2d]">Save</button>
                          <button onClick={(e) => { e.stopPropagation(); setEditingStockId(null); }} className="px-4 py-1 text-xs font-semibold text-slate-500 hover:text-slate-700">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-6">
                        <div className="flex flex-col items-end gap-1.5 text-xs">
                          <span className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-3 py-1 rounded-full font-semibold border border-amber-100 dark:border-amber-800 shadow-sm">Warns at: {item.warning_level} {item.unit}</span>
                          <span className="text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30 px-3 py-1 rounded-full font-semibold border border-red-100 dark:border-red-800 shadow-sm">Critical at: {item.alert_level} {item.unit}</span>
                        </div>
                        <span className="text-slate-300 group-hover:text-[#055b38] transition-colors flex items-center font-semibold text-xs gap-1">
                          <Edit fontSize="small" /> Edit Thresholds
                        </span>
                      </div>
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
                <div><label className="text-xs font-semibold text-slate-500 block mb-1">First Name</label><input required className="w-full border outline-none focus:border-[#055b38] rounded-lg p-2.5 text-sm" value={userFormData.first_name} onChange={e=>setUserFormData({...userFormData, first_name: e.target.value})} /></div>
                <div><label className="text-xs font-semibold text-slate-500 block mb-1">Last Name</label><input required className="w-full border outline-none focus:border-[#055b38] rounded-lg p-2.5 text-sm" value={userFormData.last_name} onChange={e=>setUserFormData({...userFormData, last_name: e.target.value})} /></div>
              </div>
              <div><label className="text-xs font-semibold text-slate-500 block mb-1">Email</label><input required type="email" className="w-full border outline-none focus:border-[#055b38] rounded-lg p-2.5 text-sm" value={userFormData.email} onChange={e=>setUserFormData({...userFormData, email: e.target.value})} /></div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">Temp Password</label>
                <input required type="password" className="w-full border outline-none focus:border-[#055b38] rounded-lg p-2.5 text-sm" value={userFormData.password} onChange={e=>setUserFormData({...userFormData, password: e.target.value})} />
                <p className="text-[10px] text-slate-400 mt-1">Provide this password to the employee.</p>
              </div>
              <div><label className="text-xs font-semibold text-slate-500 block mb-1">System Role</label>
                <select className="w-full border outline-none focus:border-[#055b38] rounded-lg p-2.5 text-sm capitalize" value={userFormData.role_name} onChange={e=>setUserFormData({...userFormData, role_name: e.target.value})}>
                  {['admin','reception','lab_staff','billing','dispatch'].map(r=><option key={r} value={r}>{r.replace('_',' ')}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsUserModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={submitUserLoading} className="bg-[#055b38] text-white px-5 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-[#044a2d] disabled:opacity-50">
                  {submitUserLoading ? 'Wait...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
