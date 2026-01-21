export type PaymentMethod = 'CASH' | 'AIRTEL_MONEY' | 'MOOV_MONEY' | 'CARD';
export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED';

export interface PaymentRequest {
  amount: number;
  currency: string;
  method: PaymentMethod;
  referenceId: string; // ID de la réservation ou du colis
  phoneNumber?: string; // Pour Mobile Money
}

export interface PaymentResult {
  transactionId: string;
  status: PaymentStatus;
  message: string;
}

export const paymentService = {
  /**
   * Simule un processus de paiement.
   */
  processPayment: async (request: PaymentRequest): Promise<PaymentResult> => {
    // Simulation délai réseau
    console.log('Processing payment for:', request.amount, request.currency);
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulation succès (90% du temps)
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
      return {
        transactionId: 'TX-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'SUCCESS',
        message: 'Paiement effectué avec succès.'
      };
    } else {
      return {
        transactionId: 'TX-FAILED',
        status: 'FAILED',
        message: 'Le paiement a été refusé par l\'opérateur.'
      };
    }
  }
};
