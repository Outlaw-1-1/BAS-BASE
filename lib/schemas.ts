import { z } from 'zod';

export const pointSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  kind: z.enum(['AI', 'AO', 'BI', 'BO']),
  required: z.boolean(),
});

export const equipmentSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(['ahu', 'rtu', 'chiller', 'boiler', 'pump']),
  quantity: z.number().int().positive(),
  points: z.array(pointSchema).min(1),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  companyAccountId: z.string().min(1),
  name: z.string().min(1),
  client: z.string().min(1),
  location: z.string().min(1),
  lifecycle: z.enum(['planning', 'design', 'review', 'issued']),
  revision: z.number().int().nonnegative(),
  status: z.enum(['draft', 'in_review', 'approved', 'rejected']),
  systems: z.array(z.string().min(1)).min(1),
  equipment: z.array(equipmentSchema).min(1),
});

export const approvalActionSchema = z.object({
  status: z.enum(['draft', 'in_review', 'approved', 'rejected']),
  actorRole: z.enum(['admin', 'engineer', 'reviewer', 'read_only']),
  actorName: z.string().min(1),
  note: z.string().optional(),
});

export const templateSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  discipline: z.enum(['controls', 'mechanical', 'commissioning']),
  sections: z.array(z.string().min(1)).min(1),
  revision: z.number().int().positive(),
  status: z.enum(['active', 'draft']),
});

export const standardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  code: z.string().min(1),
  category: z.enum(['sequence', 'points', 'commissioning', 'naming']),
  requirement: z.string().min(1),
});
