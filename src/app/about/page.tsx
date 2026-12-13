import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/about",
  "About SowTools Business Manager",
  "Learn what SowTools business management software helps small teams do, what its workspace currently supports, and where its limits are.",
);

export default function AboutPage() {
  return (
    <FeaturePage
      path="/about"
      eyebrow="ABOUT SOWTOOLS"
      title="A practical business manager for small teams"
      summary="SowTools is a web-based workspace for keeping day-to-day sales, expenses, customers, inventory, tasks, and business summaries together."
      sectionTitle="Built to make everyday business records easier to manage."
      paragraphs={[
        "SowTools brings several common small-business workflows into one signed-in workspace: sales and invoice records, payment status, expenses, customer and team details, product quantities, tasks, reports, and CSV exports. The goal is to make those records easier to review without presenting the product as a full enterprise system.",
        "Teams can link inventory products and quantities to sales invoices, print invoices or save them as PDFs, and review summaries calculated from records they have entered. Amounts currently display in PKR. The product does not currently provide currency selection, direct tax-authority e-invoicing, payment processing, payroll, or full double-entry accounting.",
        "SowTools is intended for small businesses and teams worldwide, but users should confirm that its current currency display and workflow limits fit their needs before relying on it. It helps organize operational records; it does not replace professional accounting, tax, or legal advice.",
      ]}
      points={[
        { title: "Day-to-day records", text: "Sales, invoices, expenses, customers, products, tasks, and reports." },
        { title: "Connected workflows", text: "Link an inventory product and quantity to a recorded sale." },
        { title: "Current currency", text: "Dashboard amounts currently display in Pakistani rupees (PKR)." },
        { title: "Clear limitations", text: "No payment processing, full accounting, payroll, or tax-authority e-invoicing." },
      ]}
      faqs={[
        { question: "Who is SowTools for?", answer: "SowTools is a web-based business manager for small businesses and teams worldwide that want to organize everyday operational records." },
        { question: "What currency does SowTools use?", answer: "Amounts currently display in Pakistani rupees (PKR). Users cannot currently choose another currency." },
        { question: "Is SowTools an accounting or ERP system?", answer: "No. It supports everyday business records and summaries, but it is not full double-entry accounting or an enterprise ERP system." },
      ]}
    />
  );
}
