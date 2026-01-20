export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  age: number | string;
  city: string;
  interests: string[];
  bio: string;
}

export enum SignUpStep {
  WELCOME = 0,
  DETAILS = 1,
  INTERESTS = 2,
  BIO = 3,
  SUCCESS = 4
}

export const INTEREST_OPTIONS = [
  "Fitness & Bodybuilding",
  "Outdoor Adventure",
  "Tech & Gaming",
  "Fine Dining",
  "Travel",
  "Arts & Culture",
  "Business & Networking",
  "Mindfulness",
  "Sports",
  "Music"
];