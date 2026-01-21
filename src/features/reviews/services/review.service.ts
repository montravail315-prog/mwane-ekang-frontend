export interface Review {
  id: string;
  tripId: string;
  userId: string;
  rating: number; // 1-5
  comment?: string;
  createdAt: string;
}

export const reviewService = {
  /**
   * Envoie un avis après un trajet.
   */
  submitReview: async (review: Omit<Review, 'id' | 'createdAt'>): Promise<Review> => {
    // Simulation
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      ...review,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
  }
};
