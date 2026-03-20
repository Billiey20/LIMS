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

const RoleProtectedRoute = ({ children, allowedRoles }) => {
  const { user, role, loading } = useAuth();
  
  if (loading) {
     return <div className="h-screen w-full flex items-center justify-center text-slate-500 font-semibold space-x-2"><span>Loading session...</span></div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!role) {
     return <div className="h-screen w-full flex items-center justify-center text-slate-500 font-semibold space-x-2"><span>Verifying permissions...</span></div>;
  }

  if (role !== 'admin' && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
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
          
          <Route path="/admin" element={<RoleProtectedRoute allowedRoles={['admin']}><AdminDashboard /></RoleProtectedRoute>} />
          <Route path="/reports/dashboard" element={<RoleProtectedRoute allowedRoles={['admin']}><ReportDashboard /></RoleProtectedRoute>} />
          <Route path="/physician/portal" element={<RoleProtectedRoute allowedRoles={['admin']}><PhysicianPortal /></RoleProtectedRoute>} />

          {/* Patient Management */}
          <Route path="/patients/center" element={<RoleProtectedRoute allowedRoles={['reception']}><PatientsCenter /></RoleProtectedRoute>} />
          <Route path="/patients/search" element={<RoleProtectedRoute allowedRoles={['reception']}><PatientsCenter /></RoleProtectedRoute>} />
          <Route path="/patients/entry" element={<RoleProtectedRoute allowedRoles={['reception']}><PatientsCenter /></RoleProtectedRoute>} />
          <Route path="/patients/register" element={<RoleProtectedRoute allowedRoles={['reception']}><PatientsCenter /></RoleProtectedRoute>} />
          <Route path="/registration" element={<RoleProtectedRoute allowedRoles={['reception']}><PatientsCenter /></RoleProtectedRoute>} />

          {/* Lab Operations */}
          <Route path="/requests/collection" element={<RoleProtectedRoute allowedRoles={['lab_staff']}><LabRequests /></RoleProtectedRoute>} />
          <Route path="/samples/operations" element={<RoleProtectedRoute allowedRoles={['lab_staff']}><SampleOperations /></RoleProtectedRoute>} />
          <Route path="/inventory/stock-take" element={<RoleProtectedRoute allowedRoles={['lab_staff', 'admin']}><StockTake /></RoleProtectedRoute>} />

          {/* Stock Management */}
          <Route path="/stock" element={<RoleProtectedRoute allowedRoles={['lab_staff', 'admin']}><StockOverview /></RoleProtectedRoute>} />
          <Route path="/stock/receive" element={<RoleProtectedRoute allowedRoles={['admin']}><ReceiveStock /></RoleProtectedRoute>} />
          <Route path="/stock/purchases" element={<RoleProtectedRoute allowedRoles={['admin']}><Purchases /></RoleProtectedRoute>} />
          <Route path="/stock/returns" element={<RoleProtectedRoute allowedRoles={['admin']}><Returns /></RoleProtectedRoute>} />
          <Route path="/stock/expiry" element={<RoleProtectedRoute allowedRoles={['lab_staff', 'admin']}><ExpiryTracker /></RoleProtectedRoute>} />

          {/* Results & Billing */}
          <Route path="/results" element={<RoleProtectedRoute allowedRoles={['lab_staff', 'reception', 'admin']}><Results /></RoleProtectedRoute>} />
          <Route path="/results/entry" element={<RoleProtectedRoute allowedRoles={['lab_staff']}><Results /></RoleProtectedRoute>} />
          <Route path="/billing" element={<RoleProtectedRoute allowedRoles={['billing']}><Billing /></RoleProtectedRoute>} />
          <Route path="/dispatch" element={<RoleProtectedRoute allowedRoles={['dispatch']}><Dispatch /></RoleProtectedRoute>} />
          <Route path="/dispatch/billing" element={<RoleProtectedRoute allowedRoles={['dispatch', 'billing']}><Dispatch /></RoleProtectedRoute>} />

          {/* Admin & Reporting */}
          <Route path="/admin/users/create" element={<RoleProtectedRoute allowedRoles={['admin']}><CreateUser /></RoleProtectedRoute>} />
          <Route path="/admin/audit-log" element={<RoleProtectedRoute allowedRoles={['admin']}><AuditLog /></RoleProtectedRoute>} />
          <Route path="/reports/moh" element={<RoleProtectedRoute allowedRoles={['admin']}><MOHReports /></RoleProtectedRoute>} />
          
          {/* Departments */}
          <Route path="/departments" element={<RoleProtectedRoute allowedRoles={['admin']}><Departments /></RoleProtectedRoute>} />
          <Route path="/departments/overview" element={<RoleProtectedRoute allowedRoles={['admin']}><DepartmentOverview /></RoleProtectedRoute>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
