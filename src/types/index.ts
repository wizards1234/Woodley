export interface FamilyMember {
  id: string;
  name: string;
  lastSeenWoodley: Date | null;
  isCurrentlyWithWoodley: boolean;
  relationship: string;
  avatar?: string;
}

export interface WoodleyProfile {
  name: string;
  breed: string;
  age: number;
  weight: string;
  birthday: Date;
  photos: string[];
  healthInfo: {
    lastVetVisit: Date;
    vaccinations: string[];
    medications: string[];
    allergies: string[];
  };
  personality: {
    favoriteActivities: string[];
    favoriteFoods: string[];
    quirks: string[];
  };
}

export interface WoodleyQuark {
  id: string;
  title: string;
  description: string;
  category: 'personality' | 'behavior' | 'funny' | 'cute';
  addedBy: string;
  dateAdded: Date;
}

export interface VisitNote {
  id: string;
  familyMemberId: string;
  date: Date;
  notes: string;
  photos: string[];
  activities: string[];
}
