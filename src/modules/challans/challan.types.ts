/* =========================
   CREATE CHALLAN (CUSTOMER)
========================== */

export interface CreateChallanRequest {
  challanNumber: string;
  challanDate: string;          // YYYY-MM-DD
  poNumber?: string;
  priority?: "LOW" | "MEDIUM" | "HIGH";
  remarks?: string;

  items: CreateChallanItem[];
}

export interface CreateChallanItem {
  partNumber: string;
  description?: string;
  specifications?: string;
  quantity: number;
  inspectionType: string;
}

/* =========================
   VERIFY / REJECT (ADMIN)
========================== */

export interface VerifyChallanRequest {
  verificationRemarks?: string;
}

export interface RejectChallanRequest {
  rejectionReason: string;
}

/* =========================
   RESPONSE TYPES
========================== */

export interface ChallanResponse {
  id: string;
  challanNumber: string;
  challanDate: string;
  status: string;
  priority: string;
  createdAt: string;
}
