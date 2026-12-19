import { Visit } from '../types/visit.types';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export const uploadVisit = async (visit: Visit): Promise<void> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: visit.id,
      shopName: visit.shop_name,
      outcome: visit.outcome,
      note: visit.note,
      createdAt: visit.created_at,
    }),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }
};