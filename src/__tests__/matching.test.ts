import { describe, it, expect } from "vitest";
import { scoreMatch, findMatches } from "@/domain/matching/matcher";

type TestDeclaration = {
  id: string;
  type: string;
  documentType: string;
  fullName: string;
  documentNumber: string | null;
  city: string;
  phone: string;
  status: string;
};

function makeDeclaration(overrides: Partial<TestDeclaration>): TestDeclaration {
  return {
    id: "test-id",
    type: "perdu",
    documentType: "CIP",
    fullName: "Jean Dupont",
    documentNumber: null,
    city: "Cotonou",
    phone: "+22997000000",
    status: "actif",
    ...overrides,
  };
}

describe("scoreMatch", () => {
  it("returns 0 for completely different declarations", () => {
    const a = makeDeclaration({ city: "Cotonou", fullName: "Alice" });
    const b = makeDeclaration({
      id: "other",
      type: "trouve",
      city: "Paris",
      fullName: "Bob",
    });

    const result = scoreMatch(a, b);
    expect(result.total).toBe(0);
    expect(result.cityMatch).toBe(false);
    expect(result.documentNumberMatch).toBe(false);
    expect(result.nameMatch).toBe(false);
  });

  it("returns 1 for same city only", () => {
    const a = makeDeclaration({ city: "Cotonou", fullName: "Alice" });
    const b = makeDeclaration({
      id: "other",
      type: "trouve",
      city: "Cotonou",
      fullName: "Bob",
    });

    const result = scoreMatch(a, b);
    expect(result.total).toBe(1);
    expect(result.cityMatch).toBe(true);
  });

  it("returns 5 for matching document number only", () => {
    const a = makeDeclaration({
      city: "Cotonou",
      documentNumber: "BJ12345",
      fullName: "Alice",
    });
    const b = makeDeclaration({
      id: "other",
      type: "trouve",
      city: "Porto-Novo",
      documentNumber: "BJ12345",
      fullName: "Bob",
    });

    const result = scoreMatch(a, b);
    expect(result.total).toBe(5);
    expect(result.documentNumberMatch).toBe(true);
  });

  it("returns 2 for matching name only", () => {
    const a = makeDeclaration({ city: "Cotonou", fullName: "Jean Dupont" });
    const b = makeDeclaration({
      id: "other",
      type: "trouve",
      city: "Porto-Novo",
      fullName: "Jean",
    });

    const result = scoreMatch(a, b);
    expect(result.total).toBe(2);
    expect(result.nameMatch).toBe(true);
  });

  it("returns 8 for city + number + name match", () => {
    const a = makeDeclaration({
      city: "Porto-Novo",
      documentNumber: "BJ99999",
      fullName: "Aissatou Koudou",
    });
    const b = makeDeclaration({
      id: "other",
      type: "trouve",
      city: "Porto-Novo",
      documentNumber: "BJ99999",
      fullName: "Aissatou",
    });

    const result = scoreMatch(a, b);
    expect(result.total).toBe(8);
  });

  it("normalizes accents and case", () => {
    const a = makeDeclaration({ city: "Abomey-Calavi", fullName: "Aïssatou" });
    const b = makeDeclaration({
      id: "other",
      type: "trouve",
      city: "abomey-calavi",
      fullName: "aissatou",
    });

    const result = scoreMatch(a, b);
    expect(result.cityMatch).toBe(true);
    expect(result.nameMatch).toBe(true);
  });
});

describe("findMatches", () => {
  it("finds matching found declarations for a lost one", () => {
    const lost = makeDeclaration({
      id: "lost-1",
      type: "perdu",
      city: "Cotonou",
      fullName: "Jean Dupont",
      documentNumber: "BJ11111",
    });

    const pool: TestDeclaration[] = [
      makeDeclaration({
        id: "found-1",
        type: "trouve",
        city: "Cotonou",
        fullName: "Jean",
        documentNumber: "BJ11111",
      }),
      makeDeclaration({
        id: "found-2",
        type: "trouve",
        city: "Paris",
        fullName: "Bob",
        documentNumber: "BJ22222",
      }),
      makeDeclaration({
        id: "found-3",
        type: "perdu",
        city: "Cotonou",
        fullName: "Alice",
        documentNumber: "BJ33333",
      }),
    ];

    const matches = findMatches(lost, pool);
    expect(matches).toHaveLength(1);
    expect(matches[0].id).toBe("found-1");
    expect(matches[0].score).toBe(8);
  });

  it("returns empty when no opposite type in same city", () => {
    const lost = makeDeclaration({ id: "lost-1", type: "perdu", city: "Cotonou" });
    const pool: TestDeclaration[] = [
      makeDeclaration({ id: "lost-2", type: "perdu", city: "Cotonou" }),
    ];

    const matches = findMatches(lost, pool);
    expect(matches).toHaveLength(0);
  });

  it("excludes resolved declarations", () => {
    const lost = makeDeclaration({ id: "lost-1", type: "perdu", city: "Cotonou" });
    const pool: TestDeclaration[] = [
      makeDeclaration({
        id: "found-1",
        type: "trouve",
        city: "Cotonou",
        status: "resolu",
      }),
    ];

    const matches = findMatches(lost, pool);
    expect(matches).toHaveLength(0);
  });
});
