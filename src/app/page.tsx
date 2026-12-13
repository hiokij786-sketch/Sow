import type { Metadata } from "next";
import Landing from "./landing";

export const metadata: Metadata = {
  title: { absolute: "Sow Business Manager | Small Business Management Software" },
  description:
    "Free web-based business management software for small teams worldwide. Manage sales, invoices, expenses, customers, inventory, tasks, and reports in one workspace. Amounts display in PKR.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <Landing />;
}
