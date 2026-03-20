import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ReportDashboard from './pages/reports/ReportDashboard';
import PhysicianPortal from './pages/portals/PhysicianPortal';

// Patient Management
import PatientsCenter from './pages/patients/PatientsCenter';

// Lab Operations
import LabRequests from './pages/lab/LabRequests';
import SampleOperations from './pages/lab/SampleOperations';
import StockTake from './pages/lab/StockTake';

// Stock Management
import StockOverview from './pages/stock/StockOverview';
import ReceiveStock from './pages/stock/ReceiveStock';
import Purchases from './pages/stock/Purchases';
import Returns from './pages/stock/Returns';
import ExpiryTracker from './pages/stock/ExpiryTracker';

// Results & Billing
import Results from './pages/results/Results';
import Dispatch from './pages/results/Dispatch';
import Billing from './pages/results/Billing';

// Portals
import Login from './pages/portals/Login';
import PatientLogin from './pages/portals/PatientLogin';
import PatientPortal from './pages/portals/PatientPortal';
import PasswordReset from './pages/portals/PasswordReset';

// Admin & Reports
import CreateUser from './pages/admin/CreateUser';
import AuditLog from './pages/admin/AuditLog';
import MOHReports from './pages/reports/MOHReports';
import Departments from './pages/departments/Departments';
import DepartmentOverview from './pages/departments/DepartmentOverview';

import { useAuth } from './context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
     return <div className="h-screen w-full flex items-center justify-center text-slate-500 font-semibold space-x-2"><span>Loading session...</span></div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Area */}
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/reports/dashboard" element={<ReportDashboard />} />
          <Route path="/physician/portal" element={<PhysicianPortal />} />

          {/* Patient Management */}
          <Route path="/patients/center" element={<PatientsCenter />} />
          <Route path="/patients/search" element={<PatientsCenter />} />
          <Route path="/patients/entry" element={<PatientsCenter />} />
          <Route path="/patients/register" element={<PatientsCenter />} />
          <Route path="/registration" element={<PatientsCenter />} />

          {/* Lab Operations */}
          <Route path="/requests/collection" element={<LabRequests />} />
          <Route path="/samples/operations" element={<SampleOperations />} />
          <Route path="/inventory/stock-take" element={<StockTake />} />

          {/* Stock Management */}
          <Route path="/stock" element={<StockOverview />} />
          <Route path="/stock/receive" element={<ReceiveStock />} />
          <Route path="/stock/purchases" element={<Purchases />} />
          <Route path="/stock/returns" element={<Returns />} />
          <Route path="/stock/expiry" element={<ExpiryTracker />} />

          {/* Results & Billing */}
          <Route path="/results" element={<Results />} />
          <Route path="/results/entry" element={<Results />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/dispatch" element={<Dispatch />} />
          <Route path="/dispatch/billing" element={<Dispatch />} />

          {/* Admin & Reporting */}
          <Route path="/admin/users/create" element={<CreateUser />} />
          <Route path="/admin/audit-log" element={<AuditLog />} />
          <Route path="/reports/moh" element={<MOHReports />} />
          
          {/* Departments */}
          <Route path="/departments" element={<Departments />} />
          <Route path="/departments/overview" element={<DepartmentOverview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
