
export enum CarCondition {
  New = 'New',
  Used = 'Used',
  Certified = 'Certified Pre-Owned'
}

export enum CarCategory {
  Supercar = 'Supercar',
  SUV = 'SUV',
  Sedan = 'Sedan',
  Electric = 'Electric',
  Vintage = 'Vintage',
  Sports = 'Sports'
}

export enum Region {
  Global = 'Global',
  UAE = 'UAE (GCC Spec)',
  USA = 'North America',
  EU = 'Europe',
  JP = 'Japan'
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  condition: CarCondition;
  category: CarCategory;
  region: Region;
  description: string;
  imageUrls: string[];
  videoUrl?: string; // URL object for local preview or remote URL
  sellerName: string;
  postedDate: string;
  isFeatured: boolean;
}

export interface AIPromptRequest {
  make: string;
  model: string;
  year: number;
  features: string;
  condition: string;
  region: string;
}

export type AIRefineAction = 'expand' | 'shorten' | 'hype' | 'professional';