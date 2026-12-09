import { registrationSchema } from "./validation";

export const virtualRegistrationSchema = registrationSchema.omit({ howHeard: true, school: true });
export const virtualMeeting = {
  title: "Biomedical Innovations: Inside Today's Breakthrough Devices",
  date: "Saturday, December 12, 2026",
  time: "10:00 AM",
  location: "Via Zoom",
  eventName: "Biomedical Innovations, December 12, 2026",
};
