import type { User } from "../types";

export const ME: User = { id: "me", username: "You" };

export const OTHER_USERS: User[] = [
  { id: "u1", username: "ashk" },
  { id: "u2", username: "mistyriver" },
  { id: "u3", username: "brock_the_rock" },
  { id: "u4", username: "team_rocket_jesse" },
];

export const ALL_USERS: User[] = [ME, ...OTHER_USERS];
