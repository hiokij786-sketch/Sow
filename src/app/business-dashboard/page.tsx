import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/business-dashboard",
  "Small Business Dashboard for Sales and Expenses",
  "Review recorded paid sales, expenses, pending invoice amounts, product stock, and recent activity in the SowTools business dashboard.",
);

export default function BusinessDashboardPage() {
  return (
    <FeaturePage
      path="/business-dashboard"
      eyebrow="SMALL BUSINESS DASHBOARD"
      title="A business dashboard built from your recorded activity"
      summary="Review sales, expenses, pending invoice amounts, stock, and recent transactions in one overview, using the records your team maintains in SowTools."
      sectionTitle="See practical business summaries without losing sight of the source records."
      paragraphs={[
        "The SowTools overview brings together recorded paid revenue, paid expenses, net difference, pending invoice amounts, recent transactions, customer and team counts, and product stock information. Choose a period such as this month, the last 30 days, this quarter, or this year for the financial totals.",
        "A six-month chart compares recorded paid sales and expenses by month. The dashboard also shows invoice collection and stock summaries calculated from entered records. These figures are operational summaries—not accounting statements, forecasts, bank balances, or audited financial reports.",
        "Use the dashboard to spot records that need a follow-up, then open the relevant sales, expense, inventory, or report section to review details. Amounts currently display in PKR; SowTools does not currently offer currency selection.",
      ]}
      points={[
        { title: "Financial snapshot", text: "Compare recorded paid revenue, expenses, net difference, and pending invoices." },
        { title: "Period filters", text: "Review totals for this month, last 30 days, this quarter, or this year." },
        { title: "Six-month chart", text: "Compare recorded paid sales and expenses across recent months." },
        { title: "Operational signals", text: "Review invoice collection, stock levels, and recent transactions." },
      ]}
      howToTitle="How to use the business dashboard"
      howToSteps={[
        { title: "Enter current records", description: "Keep sales, expenses, products, customers, and tasks up to date." },
        { title: "Choose a reporting period", description: "Select a date range to review the dashboard's financial totals." },
        { title: "Spot items to follow up", description: "Check pending invoices, low stock, and recent transactions." },
        { title: "Open the source list", description: "Use Sales, Finance, Inventory, or Reports to verify and update details." },
      ]}
      faqs={[
        { question: "What does the SowTools dashboard show?", answer: "It summarizes recorded paid sales and expenses, pending invoice amounts, recent transactions, stock information, and other workspace records." },
        { question: "Are dashboard figures accounting statements?", answer: "No. They are operational summaries calculated from records entered in the workspace, not audited statements, bank balances, or formal accounting reports." },
        { question: "Can I change the dashboard currency?", answer: "No. Amounts currently display in PKR; the app does not currently provide currency selection." },
      ]}
    />
  );
}
