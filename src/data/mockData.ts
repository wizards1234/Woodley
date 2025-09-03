import { FamilyMember, WoodleyProfile, WoodleyQuark } from '../types';

export const initialFamilyMembers: FamilyMember[] = [
  {
    id: '1',
    name: 'Bryan',
    lastSeenWoodley: new Date('2024-01-15'),
    isCurrentlyWithWoodley: false,
    relationship: 'Dad',
  },
  {
    id: '2',
    name: 'Bill',
    lastSeenWoodley: new Date(), // Today - he lives with Woodley
    isCurrentlyWithWoodley: true,
    relationship: 'Dad (lives with Woodley)',
  },
  {
    id: '3',
    name: 'Jeanie',
    lastSeenWoodley: new Date('2024-01-10'),
    isCurrentlyWithWoodley: false,
    relationship: 'Mom',
  },
  {
    id: '4',
    name: 'Samantha',
    lastSeenWoodley: new Date('2024-01-08'),
    isCurrentlyWithWoodley: false,
    relationship: 'Daughter',
  },
  {
    id: '5',
    name: 'Ally',
    lastSeenWoodley: new Date('2024-01-12'),
    isCurrentlyWithWoodley: false,
    relationship: 'Daughter',
  },
];

export const woodleyProfile: WoodleyProfile = {
  name: 'Woodley',
  breed: 'Golden Retriever',
  age: 3,
  weight: '75 lbs',
  birthday: new Date('2021-03-15'),
  photos: [],
  healthInfo: {
    lastVetVisit: new Date('2023-12-01'),
    vaccinations: ['Rabies', 'DHPP', 'Bordetella'],
    medications: [],
    allergies: ['Chicken'],
  },
  personality: {
    favoriteActivities: ['Fetch', 'Swimming', 'Car rides', 'Meeting new people'],
    favoriteFoods: ['Peanut butter', 'Apples', 'Cheese'],
    quirks: [],
  },
};

export const initialWoodleyQuarks: WoodleyQuark[] = [
  {
    id: '1',
    title: 'The Sock Thief',
    description: 'Woodley loves to steal socks and parade around the house with them, but never chews them - just carries them proudly!',
    category: 'behavior',
    addedBy: 'Bryan',
    dateAdded: new Date('2024-01-01'),
  },
  {
    id: '2',
    title: 'The Greeting Committee',
    description: 'When anyone comes home, Woodley brings them a toy as a welcome gift. It\'s his way of saying "Welcome back!"',
    category: 'cute',
    addedBy: 'Bill',
    dateAdded: new Date('2024-01-02'),
  },
  {
    id: '3',
    title: 'The Snore Symphony',
    description: 'Woodley snores so loudly it sounds like a freight train, but it\'s oddly comforting to fall asleep to.',
    category: 'funny',
    addedBy: 'Jeanie',
    dateAdded: new Date('2024-01-03'),
  },
  {
    id: '4',
    title: 'The Water Bowl Dancer',
    description: 'Before drinking water, Woodley does a little dance around his bowl - three spins to the left, then drinks.',
    category: 'personality',
    addedBy: 'Samantha',
    dateAdded: new Date('2024-01-04'),
  },
  {
    id: '5',
    title: 'The Shadow Chaser',
    description: 'On sunny days, Woodley chases his own shadow for hours, completely fascinated by this mysterious dark dog.',
    category: 'funny',
    addedBy: 'Ally',
    dateAdded: new Date('2024-01-05'),
  },
];
