import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/expense-tracker",
  "Business Expense Tracker for Small Teams",
  "Record business expenses with a description, category, date, amount, and payment status. Review and export expense records in SowTools.",
);

export default function ExpenseTrackerPage() {
  return (
    <FeaturePage
      path="/expense-tracker"
      eyebrow="BUSINESS EXPENSE TRACKING"
      title="A straightforward business expense tracker"
      summary="Keep expense descriptions, categories, dates, amounts, and paid or pending status together in the SowTools workspace."
      sectionTitle="Make everyday expense records easier to find and review."
      paragraphs={[
        "Record each business expense with a name or description, category, date, amount, and payment status. SowTools provides expense categories such as facilities, inventory, utilities, operations, salaries, and other, and lets your team search and edit its expense list.",
        "Mark an expense paid or pending to reflect the status your team entered. Dashboard summaries count recorded paid expenses for selected time periods; they are based on workspace data and are not bank reconciliation or formal accounting statements. Amounts currently display in PKR.",
        "Export expense records as CSV when you need to review them elsewhere. SowTools does not connect to bank accounts, scan receipts, or provide tax filing or accounting advice.",
      ]}
      points={[
        { title: "Record useful details", text: "Add an expense description, category, date, amount, and status." },
        { title: "Review payment status", text: "Keep paid and pending expense records distinguishable." },
        { title: "See recorded summaries", text: "Compare entered expenses with recorded income in workspace summaries." },
        { title: "Export as CSV", text: "Download expense records for review in a spreadsheet." },
      ]}
      howToTitle="How to track business expenses"
      howToSteps={[
        { title: "Add the expense", description: "Enter a clear description, amount, and date for the business expense." },
        { title: "Choose a category", description: "Select the closest available category so records stay consistent." },
        { title: "Set its status", description: "Mark the expense paid or pending based on your team's records." },
        { title: "Review or export", description: "Check recorded totals in the dashboard and export the expense list as CSV." },
      ]}
      faqs={[
        { question: "What information can I record for an expense?", answer: "Each expense can have a description, category, date, amount, and paid or pending status." },
        { question: "Can SowTools connect to my bank or scan receipts?", answer: "No. Expenses are entered by your team; SowTools does not provide bank feeds or receipt scanning." },
        { question: "Can I export expenses?", answer: "Yes. You can download the recorded expense list as a CSV file." },
      ]}
    />
  );
}
