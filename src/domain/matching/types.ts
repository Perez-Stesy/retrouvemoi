// Domain: Matching
// Algorithm to match lost ↔ found declarations

export type MatchResult = {
  id: string;
  fullName: string;
  city: string;
  phone: string;
  score: number;
};

export type MatchScore = {
  cityMatch: boolean;
  documentNumberMatch: boolean;
  nameMatch: boolean;
  total: number;
};
