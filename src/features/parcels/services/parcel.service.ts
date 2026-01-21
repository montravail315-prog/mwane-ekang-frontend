// import { api } from '@/services/api';
import { Parcel, CreateParcelData, ParcelStatus } from '../types';

export const parcelService = {
  /**
   * Enregistre un nouveau colis.
   */
  register: async (data: CreateParcelData): Promise<Parcel> => {
    // Dans une app réelle: return api.post<Parcel>('/parcels', data);
    
    // Simulation
    await new Promise(resolve => setTimeout(resolve, 1000));
    const mockParcel: Parcel = {
      id: Math.random().toString(36).substr(2, 9),
      trackingNumber: 'ME-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      ...data,
      status: 'RECEIVED',
      price: data.weight * 2000 + (data.value * 0.05), // Exemple de calcul
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return mockParcel;
  },

  /**
   * Récupère les détails d'un colis via son numéro de suivi.
   */
  getByTrackingNumber: async (trackingNumber: string): Promise<Parcel> => {
    // Simulation
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      id: '1',
      trackingNumber,
      senderName: 'Armand M.',
      senderPhone: '074000000',
      recipientName: 'Cynthia N.',
      recipientPhone: '066000000',
      destinationCity: 'Oyem',
      nature: 'Documents Urgents',
      weight: 0.5,
      value: 10000,
      status: 'TRANSIT',
      price: 1500,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  /**
   * Met à jour le statut d'un colis.
   */
  updateStatus: async (id: string, status: ParcelStatus): Promise<void> => {
    // Simulation
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Statut du colis ${id} mis à jour : ${status}`);
  },

  /**
   * Récupère la liste des colis pour un trajet spécifique (Chauffeur).
   */
  getForTrip: async (tripId: string): Promise<Parcel[]> => {
    // Simulation
    console.log('Fetching parcels for trip:', tripId);
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      {
        id: 'C1',
        trackingNumber: 'ME-ABC123',
        senderName: 'Armand M.',
        senderPhone: '074000000',
        recipientName: 'Cynthia N.',
        recipientPhone: '066000000',
        destinationCity: 'Oyem',
        nature: 'Documents',
        weight: 0.5,
        value: 5000,
        status: 'RECEIVED',
        price: 1500,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ];
  }
};
