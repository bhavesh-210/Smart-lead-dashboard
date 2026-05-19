import { Request } from 'express';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Sales';
}

export interface AuthRequest extends Request {
  user?: IUser;
}

export interface ILead {
  _id: string;
  name: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Referral' | 'Cold Call' | 'Other';
  salesRep: string;
  createdAt: Date;
  updatedAt: Date;
}
