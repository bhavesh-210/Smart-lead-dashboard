export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Sales';
  token: string;
}

export interface Lead {
  _id: string;
  name: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Referral' | 'Cold Call' | 'Other';
  createdAt: string;
}

export interface PaginatedResponse {
  leads: Lead[];
  total: number;
  page: number;
  pages: number;
}
