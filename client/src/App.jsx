import { useEffect, useState } from 'react';
import { ShieldCheck, Eye, Terminal } from 'lucide-react';
import {
  getServices,
  createService,
  checkService,
  toggleCrash,
  deleteService,
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} from './api/opsApi';
import ServicePanel from './components/ServicePanel';
import IncidentSection from './components/IncidentSection';
import './App.css';

export default function App() {
  const [services, setServices] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [isAdmin, setIsAdmin] = useState(true);

  const syncAll = async () => {
    try {
      const [srvRes, incRes] = await Promise.all([
        getServices(),
        getIncidents(),
      ]);
      setServices(srvRes.data);
      setIncidents(incRes.data);
    } catch (err) {
      console.error('Sync failed:', err);
    }
  };

  useEffect(() => {
    syncAll();
  }, []);

  // Service Handlers
  const handleAddService = async (payload) => {
    await createService(payload);
    await syncAll();
  };

  const handleCheckService = async (id) => {
    await checkService(id);
    await syncAll();
  };

  const handleToggleCrash = async (id) => {
    await toggleCrash(id);
    await syncAll();
  };

  const handleDeleteService = async (id) => {
    await deleteService(id);
    await syncAll();
  };

  // Incident CRUD Handlers
  const handleSaveIncident = async (payload, id) => {
    if (id) {
      await updateIncident(id, payload);
    } else {
      await createIncident(payload);
    }
    await syncAll();
  };

  const handleStatusChange = async (id, status) => {
    await updateIncident(id, { status });
    await syncAll();
  };

  const handleDeleteIncident = async (id) => {
    await deleteIncident(id);
    await syncAll();
  };

  return (
    <div className="ops-wrapper">
      <header className="ops-header">
        <div className="logo-area">
          <Terminal size={28} className="neon-icon" />
          <div>
            <h1>OpsDesk SRE</h1>
            <p>API Termination Monitor & Admin Incident CRUD</p>
          </div>
        </div>

        <button
          className={`role-toggle ${isAdmin ? 'admin-active' : 'viewer-active'}`}
          onClick={() => setIsAdmin((prev) => !prev)}
        >
          {isAdmin ? (
            <>
              <ShieldCheck size={17} /> Role: Admin (Full Control)
            </>
          ) : (
            <>
              <Eye size={17} /> Role: Standard User (Report Only)
            </>
          )}
        </button>
      </header>

      <ServicePanel
        services={services}
        isAdmin={isAdmin}
        onAddService={handleAddService}
        onCheckService={handleCheckService}
        onToggleCrash={handleToggleCrash}
        onDeleteService={handleDeleteService}
      />

      <IncidentSection
        incidents={incidents}
        isAdmin={isAdmin}
        onSaveIncident={handleSaveIncident}
        onStatusChange={handleStatusChange}
        onDeleteIncident={handleDeleteIncident}
      />
    </div>
  );
}
