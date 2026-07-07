export type Lawyer = {
  id: string;
  name: string;
  initials: string;
  title: string;
  experience: number;
  rating: number;
  reviews: number;
  court: string;
  location: string;
  languages: string[];
  specializations: string[];
  fee: number;
  nextAvailable: string;
  verified: boolean;
  autoAccept: boolean;
  accent: string;
};

export type ChatMessage = {
  id: string;
  sender: "assistant" | "user";
  text: string;
};
