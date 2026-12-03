import { describe, expect, test } from "bun:test";
import { biomedMeeting, biomedRegistrationSchema } from "./biomedRegistration";

describe("BioMed registration", () => {
  const valid = { firstName: "Student", lastName: "Example", schoolId: "123456" };
  test("requires first name", () => {
    expect(biomedRegistrationSchema.safeParse({ ...valid, firstName: " " }).success).toBe(false);
  });
  test("requires last name", () => {
    expect(biomedRegistrationSchema.safeParse({ ...valid, lastName: "" }).success).toBe(false);
  });
  test("requires School ID", () => {
    expect(biomedRegistrationSchema.safeParse({ ...valid, schoolId: "" }).success).toBe(false);
  });
  test("accepts registration without email", () => {
    expect(biomedRegistrationSchema.safeParse(valid).success).toBe(true);
  });
  test("accepts optional comments", () => {
    expect(biomedRegistrationSchema.safeParse({ ...valid, comments: "I am in a lunch duty class" }).success).toBe(true);
    expect(biomedRegistrationSchema.safeParse({ ...valid, comments: "" }).success).toBe(true);
  });
  test("rejects comments longer than 1000 characters", () => {
    expect(biomedRegistrationSchema.safeParse({ ...valid, comments: "a".repeat(1001) }).success).toBe(false);
  });
  test("rejects unsafe or excessive School ID input", () => {
    expect(biomedRegistrationSchema.safeParse({ ...valid, schoolId: "<script>" }).success).toBe(false);
    expect(biomedRegistrationSchema.safeParse({ ...valid, schoolId: "1".repeat(41) }).success).toBe(false);
  });
  test("meeting is Monday, December 7, 2026 in Room 246", () => {
    expect(biomedMeeting.date).toBe("Monday, December 7, 2026");
    expect(biomedMeeting.time).toBe("At lunch");
    expect(biomedMeeting.room).toBe("Room 246");
    expect(biomedMeeting.hallway).toBe("Engineering/CS hallway");
  });
  test("meeting is titled Bionic Frontiers: Inside Modern Prosthetics", () => {
    expect(biomedMeeting.title).toBe("Bionic Frontiers: Inside Modern Prosthetics");
  });
  test("includes the live hydraulic cyborg hand demo and candy", () => {
    expect(biomedMeeting.activities).toEqual(["Live Hydraulic Cyborg Hand Demo"]);
    expect(biomedMeeting.note).toBe("Candy will be provided");
  });
});
