import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/small-business-management-guide",
  "Small Business Management: A Practical Weekly Guide",
  "A practical small-business management routine for organizing invoices, expenses, inventory, customer records, and weekly business reviews.",
);

export default function SmallBusinessManagementGuidePage() {
  return <FeaturePage
    path="/small-business-management-guide"
    article
    eyebrow="SMALL BUSINESS MANAGEMENT GUIDE"
    title="A practical business management routine for small teams"
    summary="A simple weekly system for keeping sales, expenses, products, customer details, and team tasks up to date—without turning business admin into a full-time job."
    sectionTitle="Build a repeatable routine around the records your business already needs."
    paragraphs={[
      "Good small-business management starts with a dependable record of what happened. Choose one place for current sales, expenses, customer details, products, and tasks. When information is scattered across notebooks, chats, and spreadsheets, people can make decisions from different versions of the same record. Keep the routine simple enough that the team can follow it every week.",
      "For each sale, record the customer, what was sold, the date, the amount, and whether the invoice is paid, pending, or overdue. If the sale includes a stock item, record the quantity too. At the end of the week, review unpaid invoices and assign a clear follow-up action. Recording a payment status is useful even when payments are collected separately.",
      "Record business expenses as they happen rather than trying to reconstruct them at month-end. Keep the description, category, date, amount, and payment status together. Then compare recorded income and expenses over the same date range. This gives the team a clearer view of recorded cash flow; it is not a substitute for formal accounting, tax advice, or reconciled bank statements.",
      "Set a regular time to check product quantities. Add new items with a consistent SKU or item code, review low-stock products, and compare important counts with what is physically available. When a sale changes stock, update the inventory record as part of the sales workflow so the next person does not rely on an outdated number.",
      "Keep customer and team details useful and current. Store only the business details the team needs, agree who is responsible for updating them, and review open tasks at the same weekly check-in. A short list of owners and next steps is often more useful than a long list of tasks without clear responsibility.",
      "Finish the weekly review by checking invoice status, recorded expenses, stock that needs attention, and the next few team tasks. SowTools brings these kinds of business records into one signed-in workspace, with sales and invoice tracking, expenses, customer and team records, inventory, tasks, and reports. Start with the sections you actually use and build a consistent routine before adding more process.",
    ]}
    points={[
      { title: "Keep one current record", text: "Use a consistent place for sales, expenses, products, customers, and tasks." },
      { title: "Review sales weekly", text: "Check invoice status and assign follow-up for pending or overdue sales." },
      { title: "Update stock as you sell", text: "Record product quantities and review items that may need attention." },
      { title: "Close with next steps", text: "Compare recorded income and expenses, then assign the next actions." },
    ]}
    howToTitle="A practical weekly small-business review"
    howToSteps={[
      { title: "Reconcile your current records", description: "Check that recent sales, expenses, and customer updates have been entered." },
      { title: "Follow up on invoices", description: "Review pending or overdue records and assign a next action." },
      { title: "Check inventory", description: "Review low stock and update quantities when sales or counts change." },
      { title: "Review tasks and owners", description: "Confirm what is open, who is responsible, and when it is due." },
      { title: "Set the next review", description: "Choose a regular time to repeat the process and keep records current." },
    ]}
    faqs={[
      { question: "What should a small business review every week?", answer: "Review recent sales and invoice status, recorded expenses, product quantities that need attention, customer follow-ups, and open team tasks." },
      { question: "How can a small team keep business records organized?", answer: "Choose a shared source of truth, record transactions consistently, assign owners for updates, and use a short recurring review to catch missing or outdated information." },
      { question: "Is business management software a replacement for accounting advice?", answer: "No. A business manager can organize day-to-day records, but it does not replace an accountant, tax professional, formal accounting process, or bank reconciliation." },
    ]}
  />;
}
