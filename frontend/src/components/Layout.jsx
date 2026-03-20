import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
   Dashboard, People, Science, Vaccines, ReceiptLong,
   Settings, AccountCircle, Receipt, Description, Security,
   HealthAndSafety, FolderSpecial, Menu, Close, Send,
   Inventory2, AddShoppingCart, ShoppingBag, Undo, EventBusy, Logout, AdminPanelSettings, Timeline, SpaceDashboard
} from '@mui/icons-material';
import logo from '../assets/logo.jpeg';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
   const location = useLocation();
   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
   const { user, role, logout } = useAuth();

   const navGroups = [
      {
         title: "Core Operations",
         items: [
            { name: "Dashboard", path: "/", icon: <Dashboard fontSize="small" />, allowedRoles: ['admin', 'reception', 'lab_staff', 'billing', 'dispatch'] },
            { name: "Patients' center", path: "/patients/center", icon: <People fontSize="small" />, allowedRoles: ['admin', 'reception'] },
            { name: "Lab Requests", path: "/requests/collection", icon: <Vaccines fontSize="small" />, allowedRoles: ['admin', 'lab_staff'] },
            { name: "Results", path: "/results", icon: <Description fontSize="small" />, allowedRoles: ['admin', 'lab_staff', 'reception'] }
         ]
      },
      {
         title: "Billing and Dispatch",
         items: [
            { name: "Billing", path: "/billing", icon: <Receipt fontSize="small" />, allowedRoles: ['admin', 'billing'] },
            { name: "Dispatch", path: "/dispatch", icon: <Send fontSize="small" />, allowedRoles: ['admin', 'dispatch'] }
         ]
      },
      {
         title: "Stock Management",
         items: [
            { name: "Stock Overview",   path: "/stock",           icon: <Inventory2 fontSize="small" />, allowedRoles: ['admin', 'lab_staff'] },
            { name: "Receive Stock",    path: "/stock/receive",   icon: <AddShoppingCart fontSize="small" />, allowedRoles: ['admin'] },
            { name: "Purchases",        path: "/stock/purchases", icon: <ShoppingBag fontSize="small" />, allowedRoles: ['admin'] },
            { name: "Returns",          path: "/stock/returns",   icon: <Undo fontSize="small" />, allowedRoles: ['admin'] },
            { name: "Expiry Tracker",   path: "/stock/expiry",   icon: <EventBusy fontSize="small" />, allowedRoles: ['admin', 'lab_staff'] },
         ]
      },
      {
         title: "Administration",
         items: [
            { name: "Admin Dashboard", path: "/admin", icon: <SpaceDashboard fontSize="small" />, allowedRoles: ['admin'] }
         ]
      }
   ];

   const filteredGroups = navGroups.map(group => ({
      ...group,
      items: group.items.filter(item => item.allowedRoles.includes(role) || role === 'admin')
   })).filter(group => group.items.length > 0);

   const userInitials = user?.user_metadata?.first_name 
      ? `${user.user_metadata.first_name[0]}${user.user_metadata.last_name ? user.user_metadata.last_name[0] : ''}`
      : 'U';

   return (
      <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden font-sans text-slate-900 dark:text-slate-100">

         {/* Sidebar Navigation */}
         <aside 
            className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 flex-none z-20 overflow-y-auto overflow-x-hidden scrollbar-none transition-all duration-300 [&::-webkit-scrollbar]:hidden`}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
         >
            <div className={`px-4 pt-6 pb-4 flex flex-col items-center sticky top-0 bg-white dark:bg-slate-900 z-10 transition-all duration-300`}>
               <div className={`relative w-full flex ${isSidebarOpen ? 'justify-center' : 'justify-center'}`}>
                  <img 
                     src={logo} 
                     alt="Biopassion Diagnostics Logo" 
                     className={`${isSidebarOpen ? 'w-[68px] h-[68px]' : 'w-9 h-9'} object-contain rounded-full shadow-sm transition-all duration-300`} 
                  />
                  <button 
                     onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                     className={`text-slate-500 hover:text-[#055b38] transition-colors p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 ${isSidebarOpen ? 'absolute -top-2 -right-1' : ''}`}
                  >
                     {isSidebarOpen ? <Close fontSize="small" /> : <Menu fontSize="small" />}
                  </button>
               </div>
               
               {isSidebarOpen && (
                  <div className="mt-3 text-center">
                     <h1 className="font-black text-xs tracking-[0.3em] text-[#055b38] uppercase">LISMS</h1>
                  </div>
               )}
            </div>

            <nav className={`flex-1 ${isSidebarOpen ? 'p-4' : 'py-4 px-2'} space-y-6 overflow-x-hidden mt-4 scrollbar-none [&::-webkit-scrollbar]:hidden`} style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
               {filteredGroups.map((group, idx) => (
                  <div key={idx}>
                     {isSidebarOpen ? (
                        <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">{group.title}</p>
                     ) : (
                        <div className="w-full flex justify-center mb-2">
                           <div className="w-4 h-[1px] bg-slate-300 dark:bg-slate-700"></div>
                        </div>
                     )}
                     <ul className="space-y-1">
                        {group.items.map((item) => {
                           const isActive = location.pathname === item.path || (location.pathname !== "/" && item.path !== "/" && location.pathname.startsWith(item.path));
                           return (
                              <li key={item.path}>
                                 <Link
                                    to={item.path}
                                    title={!isSidebarOpen ? item.name : undefined}
                                    className={`w-full flex items-center ${isSidebarOpen ? 'gap-3 px-3 py-2' : 'justify-center py-3'} rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-[#055b38]/10 text-[#055b38] dark:text-[#055b38] border border-[#055b38]/20" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#055b38] dark:hover:text-[#055b38] border border-transparent"
                                       }`}
                                 >
                                    {item.icon}
                                    {isSidebarOpen && <span className="truncate">{item.name}</span>}
                                 </Link>
                              </li>
                           );
                        })}
                     </ul>
                  </div>
               ))}
            </nav>

            <div className={`p-4 mt-auto mb-4 flex ${isSidebarOpen ? '' : 'justify-center'}`}>
               <button 
                  title={!isSidebarOpen ? "Settings" : undefined}
                  className={`flex items-center ${isSidebarOpen ? 'gap-3 px-3' : 'justify-center'} py-2 w-full rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#055b38] dark:hover:text-[#055b38] transition-colors`}
               >
                  <Settings fontSize="small" />
                  {isSidebarOpen && <span>Settings</span>}
               </button>
            </div>
         </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-none bg-slate-50 dark:bg-slate-900/50">
         {/* Top Header */}
         <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 flex justify-between items-center shrink-0 shadow-sm z-10">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
               {/* Could add breadcrumbs or title here */}
            </h2>
            <div className="flex items-center gap-4">
               <div className="flex flex-col items-end hidden sm:flex">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{user?.user_metadata?.first_name} {user?.user_metadata?.last_name}</span>
                  <div className="flex items-center gap-2">
                     <span className="text-[10px] bg-[#055b38]/10 text-[#055b38] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider">{(role || 'User').replace('_', ' ')}</span>
                  </div>
               </div>
               <div className="w-10 h-10 rounded-full bg-[#055b38] text-white flex items-center justify-center font-bold text-lg pointer-events-none">
                  {userInitials}
               </div>
               <button 
                  onClick={logout}
                  title="Logout"
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors ml-2"
               >
                  <Logout fontSize="small" />
               </button>
            </div>
         </header>

         <div className="flex-1 flex flex-col">
               <Outlet />
            </div>
            {/* Global Footer */}
            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 mt-auto shrink-0 flex items-center justify-between text-xs text-slate-500">
               <div className="flex flex-col gap-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Biopassion Diagnostics Center</span>
                  <span>123 Medical Plaza, Health Avenue, Cityville</span>
                  <span>Contact: info@biopassion.local | +1 (555) 123-4567</span>
               </div>
               <div className="flex flex-col items-end gap-1">
                  <span className="font-bold text-emerald-700 dark:text-emerald-500 uppercase tracking-widest">Quality. Accurate. Timely.</span>
                  <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
               </div>
            </footer>
         </main>

      </div>
   );
}

// Simple fallback icon wrapper
function FactCheckIcon() {
   return <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}
