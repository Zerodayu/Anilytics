import { useQuery } from '@tanstack/react-query';
import api from './client';

export interface Batch {
  id: number;
  variety: string;
  quantity_kg: string;
  harvest_date: string;
  source_farm: string;
  storage_location: string;
  estimated_shelf_life: number;
  quality_grade: string;
  temperature_requirement: string;
  humidity_requirement: string;
  status: string;
  qr_code_url: string;
  created_at: string;
  updated_at: string;
  days_remaining: string;
}

interface BatchResponse {
  success: boolean;
  count: number;
  data: Batch[];
}

// Function to fetch batches
const fetchBatches = async (): Promise<Batch[]> => {
  const { data } = await api.get<BatchResponse>('/batches');
  return data.data;
};

// React Query hook
export const useBatches = () => {
  return useQuery({
    queryKey: ['batches'],
    queryFn: fetchBatches,
  });
};