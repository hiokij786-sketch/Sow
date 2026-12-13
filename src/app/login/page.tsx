import type { Metadata } from "next";
import Auth from "../auth-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <Auth/>;
}
