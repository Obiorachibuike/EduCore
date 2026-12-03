import { describe, it, expect } from "vitest";
import { calculateGrade, calculateGPA } from "../lib/validations";

describe("Grading", () => {
  it("calculates correct grades", () => {
    expect(calculateGrade(75).grade).toBe("A");
    expect(calculateGrade(65).grade).toBe("B");
    expect(calculateGrade(55).grade).toBe("C");
    expect(calculateGrade(47).grade).toBe("D");
    expect(calculateGrade(42).grade).toBe("E");
    expect(calculateGrade(30).grade).toBe("F");
  });

  it("calculates GPA correctly", () => {
    const results = [
      { score: 75, credits: 3 },
      { score: 65, credits: 3 },
      { score: 55, credits: 2 },
    ];
    const gpa = calculateGPA(results);
    expect(gpa).toBe(4.13);
  });

  it("returns 0 GPA for empty results", () => {
    expect(calculateGPA([])).toBe(0);
  });
});
