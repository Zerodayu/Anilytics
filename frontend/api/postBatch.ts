import api from './client';

export interface CreateBatchPayload {
    variety: string;
    quantity_kg: number; // Changed to number
    storage_location: string;
    status: string;
    source_farm?: string; // Added optional fields that might be required
    harvest_date?: string;
    estimated_shelf_life?: number;
    quality_grade?: string;
    temperature_requirement?: string;
    humidity_requirement?: string;
}

export async function postBatch(payload: CreateBatchPayload) {
    try {
        // Convert quantity_kg to number before sending
        const formattedPayload = {
            ...payload,
            quantity_kg: Number(payload.quantity_kg),
            harvest_date: payload.harvest_date || new Date().toISOString().split('T')[0],
            source_farm: payload.source_farm || 'Default Farm'
        };

        const response = await api.post('/batches', formattedPayload);
        return response.data;
    } catch (error: any) {
        // Enhanced error handling
        const errorMessage = error.response?.data?.message || error.message;
        console.error('Error creating batch:', errorMessage);
        throw new Error(errorMessage);
    }
}
