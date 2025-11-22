export type Student = {
  id: string;
  name: string;
  email: string;
  background: 'Mechanical' | 'Civil' | 'Computer Science' | 'Electrical' | 'Biotechnology' | 'Other';
  registeredAt: Date;
};
