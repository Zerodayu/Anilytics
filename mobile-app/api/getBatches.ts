import api from "./client";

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

export const getBatchById = async (id: string): Promise<Batch> => {
  try {
    const response = await api.get(`/batches/${id}`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch batch:", error);
    throw error;
  }
};
