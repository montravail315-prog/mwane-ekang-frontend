export type ParcelStatus = 'RECEIVED' | 'LOADED' | 'TRANSIT' | 'ARRIVED' | 'DELIVERED';

export interface Parcel {
  id: string;
  trackingNumber: string;
  senderName: string;
  senderPhone: string;
  recipientName: string;
  recipientPhone: string;
  destinationCity: string;
  nature: string;
  weight: number;
  value: number;
  status: ParcelStatus;
  price: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateParcelData {
  senderName: string;
  senderPhone: string;
  recipientName: string;
  recipientPhone: string;
  destinationCity: string;
  nature: string;
  weight: number;
  value: number;
}
