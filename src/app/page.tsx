import type { Metadata } from "next";
import Landing from "./landing";

export const metadata: Metadata = {
  title: "SowTools Business Manager | Small Business Software",
  description:
    "Web-based business management software for small teams worldwide. Manage sales, invoices, expenses, customers, inventory, tasks, and reports in one workspace. Amounts display in PKR.",
};

export default function HomePage() {
  return <Landing />;
}
