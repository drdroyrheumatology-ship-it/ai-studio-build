export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  type: string;
  message?: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface JointPainAssessment {
  id: string;
  tenderJointsCount: number;
  swollenJointsCount: number;
  patientGlobalAssessment: number; // 0 to 10
  evaluatorGlobalAssessment: number; // 0 to 10
  cdaiScore: number;
  severity: 'Remission' | 'Low' | 'Moderate' | 'High';
  date: string;
}
