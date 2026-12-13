import { useState } from 'react';
import {
  Plus,
  RefreshCw,
  PowerOff,
  Power,
  Trash2,
  Activity,
} from 'lucide-react';

export default function ServicePanel({
  services,
  isAdmin,
  onAddService,
  onCheckService,
  onToggleCrash,
  onDeleteService,
}) {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [adding, setAdding] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;
    setAdding(true);
    try {
      await onAddService({ name, url });
      setName('');
      setUrl('');
    } finally {
      setAdding(false);
    }
  };

  return (
    <section className="glass-panel section-block">
      <div className="section-header">
        <div>
          <h2>1. Monitored API Endpoints</h2>
          <p className="subtext">
            Ping live endpoints or use the Admin Kill Switch to simulate an API termination.
          </p>
        </div>
      </div>

      {isAdmin && (
        <form className="inline-form" onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Service Name (e.g., Payments Gateway)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="url"
            placeholder="Endpoint URL (e.g., https://api.github.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          <button type="submit" className="btn-cyan" disabled={adding}>
            <Plus size={16} />
            {adding ? 'Probing...' : 'Register API'}
          </button>
        </form>
      )}

      <div className="services-grid">
        {services.length === 0 ? (
          <p className="empty-text">No APIs registered yet. Switch to Admin Mode to add one.</p>
        ) : (
          services.map((srv) => {
            const isUp = srv.status === 'UP';
            return (
              <div
                key={srv._id}
                className={`service-card ${isUp ? 'card-up' : 'card-down'}`}
              >
                <div className="srv-top">
                  <div>
                    <h3>{srv.name}</h3>
                    <span className="srv-url">{srv.url}</span>
                  </div>
                  <span className={`pill ${isUp ? 'pill-up' : 'pill-down'}`}>
                    {srv.status}
                  </span>
                </div>

                <div className="srv-meta">
                  <span>
                    <Activity size={13} /> {isUp ? `${srv.lastResponseTimeMs} ms` : 'Terminated / 503'}
                  </span>
                  <span>
                    Checked: {new Date(srv.lastCheckedAt).toLocaleTimeString()}
                  </span>
                </div>

                <div className="srv-actions">
                  <button
                    className="btn-sm"
                    onClick={() => onCheckService(srv._id)}
                    title="Ping Endpoint Now"
                  >
                    <RefreshCw size={14} /> Ping
                  </button>

                  {isAdmin && (
                    <>
                      <button
                        className={`btn-sm ${srv.isSimulatedDown ? 'btn-restore' : 'btn-kill'}`}
                        onClick={() => onToggleCrash(srv._id)}
                      >
                        {srv.isSimulatedDown ? (
                          <>
                            <Power size={14} /> Restore API
                          </>
                        ) : (
                          <>
                            <PowerOff size={14} /> Terminate API
                          </>
                        )}
                      </button>

                      <button
                        className="btn-sm btn-del"
                        onClick={() => onDeleteService(srv._id)}
                        title="Remove Endpoint"
                      >
                        <Trash2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
