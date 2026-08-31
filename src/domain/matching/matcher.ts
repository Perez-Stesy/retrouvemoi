// Domain: Matching
// Core algorithm: match lost ↔ found declarations

import type { MatchResult, MatchScore } from "./types";

type DeclarationLike = {
  id: string;
  type: string;
  documentType: string;
  fullName: string;
  documentNumber: string | null;
  city: string;
  phone: string;
  status: string;
};

function normalize(s: string | null | undefined): string {
  return (s || "")
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function scoreMatch(a: DeclarationLike, b: DeclarationLike): MatchScore {
  const cityMatch = normalize(a.city) === normalize(b.city);
  const documentNumberMatch =
    !!a.documentNumber &&
    !!b.documentNumber &&
    normalize(a.documentNumber) === normalize(b.documentNumber);
  const nameMatch = (() => {
    const nameA = normalize(a.fullName);
    const nameB = normalize(b.fullName);
    return !!(nameA && nameB && (nameA.includes(nameB) || nameB.includes(nameA)));
  })();

  let total = 0;
  if (cityMatch) total += 1;
  if (documentNumberMatch) total += 5;
  if (nameMatch) total += 2;

  return { cityMatch, documentNumberMatch, nameMatch, total };
}

export function findMatches(
  target: DeclarationLike,
  pool: DeclarationLike[]
): MatchResult[] {
  const oppositeType = target.type === "perdu" ? "trouve" : "perdu";

  return pool
    .filter(
      (d) =>
        d.id !== target.id &&
        d.type === oppositeType &&
        d.status === "actif" &&
        d.documentType === target.documentType &&
        normalize(d.city) === normalize(target.city)
    )
    .map((d) => ({
      id: d.id,
      fullName: d.fullName,
      city: d.city,
      phone: d.phone,
      score: scoreMatch(target, d).total,
    }))
    .sort((a, b) => b.score - a.score);
}
