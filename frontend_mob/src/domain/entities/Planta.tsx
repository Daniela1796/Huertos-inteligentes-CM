export interface Plant {
  id?: number;
  name: string;
  type: string;
  humidity: number;
  lightLevel: number;
  healthStatus: string;
  description?: string;
  image?: string;
  created_at?: string;
  updated_at?: string;
}
