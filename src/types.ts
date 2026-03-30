export type AvatarId = 'nirahua' | 'pawan-singh' | 'khesari-lal' | 'amitabh' | 'madhuri' | 'avengers' | 'default';

export interface Avatar {
  id: AvatarId;
  name: string;
  description: string;
  vibe: string;
  languages: string[];
  icon: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueTime?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  sentiment?: string;
}

export interface DeviceState {
  wifi: boolean;
  brightness: number;
  bluetooth: boolean;
  volume: number;
}
