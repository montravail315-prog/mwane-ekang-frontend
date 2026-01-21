import { TripStatus } from '../../trips/types';

export interface Vehicle {
  id: string;
  plateNumber: string;
  model: string;
  capacity: number;
  status: 'ACTIVE' | 'MAINTENANCE' | 'INACTIVE';
}

export interface IncidentReport {
  id: string;
  tripId: string;
  type: 'MECHANICAL' | 'TRAFFIC' | 'WEATHER' | 'OTHER';
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  timestamp: string;
}

export const fleetService = {
  /**
   * Met à jour le statut du trajet en temps réel.
   */
  updateTripStatus: async (tripId: string, status: TripStatus): Promise<void> => {
    // Dans une app réelle: api.patch(`/trips/${tripId}/status`, { status });
    console.log(`Trip ${tripId} status updated to ${status}`);
  },

  /**
   * Déclare un incident sur le trajet.
   */
  reportIncident: async (report: Omit<IncidentReport, 'id' | 'timestamp'>): Promise<IncidentReport> => {
    const newReport: IncidentReport = {
      ...report,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    console.log('Incident reported:', newReport);
    return newReport;
  }
};
