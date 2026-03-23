import type { AppUser, CompanyAccount, ProjectInput } from '@/lib/types';

export const sampleCompanyAccount: CompanyAccount = {
  id: 'acct-001',
  name: 'Acme Controls',
  slug: 'acme-controls',
};

export const sampleUsers: AppUser[] = [
  {
    id: 'user-1',
    name: 'Alex Admin',
    email: 'alex@acme.example',
    role: 'admin',
    companyAccountId: sampleCompanyAccount.id,
  },
  {
    id: 'user-2',
    name: 'Erin Engineer',
    email: 'erin@acme.example',
    role: 'engineer',
    companyAccountId: sampleCompanyAccount.id,
  },
  {
    id: 'user-3',
    name: 'Riley Reviewer',
    email: 'riley@acme.example',
    role: 'reviewer',
    companyAccountId: sampleCompanyAccount.id,
  },
  {
    id: 'user-4',
    name: 'Robin Read Only',
    email: 'robin@acme.example',
    role: 'read_only',
    companyAccountId: sampleCompanyAccount.id,
  },
];

export const sampleProject: ProjectInput = {
  id: 'proj-001',
  companyAccountId: sampleCompanyAccount.id,
  name: 'Central Utility Plant Upgrade',
  client: 'Acme Facilities',
  location: 'Denver, CO',
  lifecycle: 'review',
  revision: 2,
  status: 'in_review',
  systems: ['CHW Plant', 'AHU Control', 'Smoke Control'],
  equipment: [
    {
      id: 'eq-ahu-1',
      name: 'AHU-1',
      type: 'ahu',
      quantity: 1,
      points: [
        { id: 'p1', name: 'Supply Air Temp', kind: 'AI', required: true },
        { id: 'p2', name: 'Discharge Air Temp Setpoint', kind: 'AO', required: true },
        { id: 'p3', name: 'Fan Status', kind: 'BI', required: true },
        { id: 'p4', name: 'Fan Start Command', kind: 'BO', required: true },
      ],
    },
    {
      id: 'eq-pump-1',
      name: 'CHWP-1',
      type: 'pump',
      quantity: 2,
      points: [
        { id: 'p5', name: 'Pump Status', kind: 'BI', required: true },
        { id: 'p6', name: 'Pump Start Command', kind: 'BO', required: true },
        { id: 'p7', name: 'Differential Pressure', kind: 'AI', required: true },
      ],
    },
  ],
};
