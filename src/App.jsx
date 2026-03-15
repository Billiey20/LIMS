import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import WorkflowDashboard from './pages/WorkflowDashboard';
import ReportDashboard from './pages/reports/ReportDashboard';
import PhysicianPortal from './pages/portals/PhysicianPortal';

// Patient Management
import PatientsCenter from './pages/patients/PatientsCenter';

// Lab Operations
import LabRequests from './pages/lab/LabRequests';
import SampleOperations from './pages/lab/SampleOperations';
import StockTake from './pages/lab/StockTake';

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
import UserManagement from './pages/admin/UserManagement';
import CreateUser from './pages/admin/CreateUser';
import AuditLog from './pages/admin/AuditLog';
import MOHReports from './pages/reports/MOHReports';
import Departments from './pages/departments/Departments';
import DepartmentOverview from './pages/departments/DepartmentOverview';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/workflow" element={<WorkflowDashboard />} />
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

          {/* Results & Billing */}
          <Route path="/results" element={<Results />} />
          <Route path="/results/entry" element={<Results />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/dispatch" element={<Dispatch />} />
          <Route path="/dispatch/billing" element={<Dispatch />} />

          {/* Admin & Reporting */}
          <Route path="/admin/users" element={<UserManagement />} />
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
