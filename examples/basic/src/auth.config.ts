import { MockGitHub } from "@mockatoo/connect-authjs";
import { NextAuthConfig } from "next-auth";
import github from "next-auth/providers/github";

export const authConfig: NextAuthConfig = {
  providers: [process.env.NODE_ENV === "development" ? MockGitHub() : github],
  callbacks: {
    authorized: ({ auth }) => !!auth,
  },
};
