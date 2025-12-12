export interface User {
  id: string;
  name: string;
  email: string;
  role: 'professional' | 'admin' | 'patient';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export interface SentimentRecord {
  id: string;
  date: string;
  type: 'Ansiedade' | 'Felicidade' | 'Tristeza' | 'Estresse' | 'Calma';
  intensity: number; // 1-10
  note: string;
}

export interface PatientData {
  id: number;
  name: string;
  status: string;
  lastSession: string;
  mood: string;
  history: SentimentRecord[];
}