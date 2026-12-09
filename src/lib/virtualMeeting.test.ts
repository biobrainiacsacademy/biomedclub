import { describe, expect, it } from "vitest";
import { virtualRegistrationSchema } from "./virtualMeeting";

describe("virtual registration validation", () => {
  const valid = { firstName: "Student", lastName: "Example", email: "student@example.com", grade: "10", questions: "" };
  it("requires first and last names", () => {
    expect(virtualRegistrationSchema.safeParse({ ...valid, firstName: " " }).success).toBe(false);
    expect(virtualRegistrationSchema.safeParse({ ...valid, lastName: "" }).success).toBe(false);
  });
  it("requires a valid personal email", () => {
    expect(virtualRegistrationSchema.safeParse({ ...valid, email: "" }).success).toBe(false);
    expect(virtualRegistrationSchema.safeParse({ ...valid, email: "not an email" }).success).toBe(false);
  });
  it("accepts only high school grades", () => {
    for (const grade of ["9", "10", "11", "12"]) expect(virtualRegistrationSchema.safeParse({ ...valid, grade }).success).toBe(true);
    expect(virtualRegistrationSchema.safeParse({ ...valid, grade: "8" }).success).toBe(false);
  });
  it("accepts registration without collecting a school name", () => {
    const result = virtualRegistrationSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data).not.toHaveProperty("school");
  });
  it("allows comments to be omitted but caps them at 2000 characters", () => {
    const { questions, ...withoutComments } = valid;
    expect(virtualRegistrationSchema.safeParse(withoutComments).success).toBe(true);
    expect(virtualRegistrationSchema.safeParse({ ...valid, questions: "a".repeat(2001) }).success).toBe(false);
  });
});
