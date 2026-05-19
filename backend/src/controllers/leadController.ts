import { Response } from 'express';
import { AuthRequest } from '../types';
import Lead from '../models/Lead';
import { Parser } from 'json2csv';

export const createLead = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, status, source } = req.body;
    const lead = await Lead.create({
      name,
      email,
      status,
      source,
      salesRep: req.user?.id,
    });
    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getLeads = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const { status, source, search } = req.query;

    const query: any = {};
    if (req.user?.role !== 'Admin') {
      query.salesRep = req.user?.id;
    }
    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const leads = await Lead.find(query).skip(skip).limit(limit).sort({ createdAt: -1 });
    const total = await Lead.countDocuments(query);

    res.json({
      leads,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const exportLeads = async (req: AuthRequest, res: Response) => {
  try {
    const { status, source, search } = req.query;
    const query: any = {};
    if (req.user?.role !== 'Admin') {
      query.salesRep = req.user?.id;
    }
    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const leads = await Lead.find(query).lean();
    if (leads.length === 0) {
      return res.status(404).json({ message: 'No leads found to export' });
    }

    const fields = ['name', 'email', 'status', 'source', 'createdAt'];
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(leads);

    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
