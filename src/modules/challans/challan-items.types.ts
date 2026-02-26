export interface CreateChallanItemRequest {
  partNumber: string;
  description?: string;
  specifications?: string;
  quantity: number;
  inspectionType: string;
}

export interface UpdateChallanItemRequest {
  description?: string;
  specifications?: string;
  quantity?: number;
  inspectionType?: string;
}
