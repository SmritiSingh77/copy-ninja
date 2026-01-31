
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  image: string;
  missionRank: 'S' | 'A' | 'B';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Nature Transformation' | 'Hidden Jutsu' | 'Tactical';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
