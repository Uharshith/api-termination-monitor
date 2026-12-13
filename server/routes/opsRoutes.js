import express from 'express';
import {
  getServices,
  createService,
  checkServiceHealth,
  toggleSimulateCrash,
  deleteService,
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} from '../controllers/opsController.js';

const router = express.Router();

// Monitored API Endpoints
router.get('/services', getServices);
router.post('/services', createService);
router.post('/services/:id/check', checkServiceHealth);
router.patch('/services/:id/simulate-crash', toggleSimulateCrash);
router.delete('/services/:id', deleteService);

// Incident CRUD Endpoints
router.get('/incidents', getIncidents);
router.post('/incidents', createIncident);
router.put('/incidents/:id', updateIncident);
router.delete('/incidents/:id', deleteIncident);

export default router;
