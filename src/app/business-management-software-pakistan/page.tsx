import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/business-management-software-pakistan",
  "Business Management Software in Pakistan",
  "SowTools is a PKR-based business management app for small teams in Pakistan. Organize invoices, expenses, customers, inventory, tasks, and business reports.",
);

export default function PakistanBusinessManagementPage() {
  return <FeaturePage
    path="/business-management-software-pakistan"
    eyebrow="BUSINESS MANAGEMENT SOFTWARE IN PAKISTAN"
    title="A practical business management app for small teams in Pakistan"
    summary="Keep sales and invoice records, expenses, customers, products, stock, and team tasks together. SowTools displays business amounts in PKR and gives small teams one private workspace for day-to-day records."
    sectionTitle="Organize your everyday business records in one PKR-based workspace."
    paragraphs={[
      "SowTools is a web-based business manager for small businesses and teams that want a clearer record of day-to-day work. Use the workspace to create sales and invoice records, follow paid, pending, or overdue status, record expenses, keep customer details, track products and stock quantities, organize tasks, and review reports.",
      "For teams working in Pakistan, the dashboard displays business amounts in Pakistani rupees (PKR). Link an inventory item and quantity to a sales invoice to update its recorded stock, export records as CSV, and print or save an invoice as a PDF. The app focuses on these practical records rather than claiming to be a complete ERP or accounting suite.",
      "SowTools may suit a small team that wants invoices, expenses, customers, product counts, and tasks in one signed-in place. If your business specifically needs direct FBR e-invoicing, payroll, payment processing, multi-warehouse controls, or full double-entry accounting, confirm those requirements before choosing a tool: those are not features currently offered by SowTools.",
      "Start with the records your team already maintains. Add real business details to your private workspace, agree who updates each record, and review outstanding invoices, expenses, stock, and tasks on a regular schedule. A consistent routine makes the information more useful than adding features your business does not need.",
    ]}
    points={[
      { title: "Sales and invoices", text: "Record customers, invoice details, dates, amounts, and payment status." },
      { title: "Expenses and reports", text: "Organize expense records and review recorded business activity." },
      { title: "Products and stock", text: "Track products, item codes, categories, prices, and quantities." },
      { title: "PKR dashboard", text: "View displayed business amounts in Pakistani rupees." },
    ]}
    faqs={[
      { question: "Is SowTools business management software for Pakistan?", answer: "SowTools is a web-based business manager that displays business amounts in Pakistani rupees (PKR). Small teams can use it to organize invoices, expenses, customers, inventory, tasks, and reports." },
      { question: "Does SowTools provide direct FBR e-invoicing?", answer: "No. SowTools records sales invoices and payment status, but it does not currently provide direct FBR e-invoicing integration." },
      { question: "Is SowTools a complete accounting or ERP system?", answer: "No. SowTools focuses on practical business records such as sales, expenses, customers, inventory, tasks, and reports. It does not currently offer full double-entry accounting, payroll, or enterprise ERP workflows." },
      { question: "Can I track inventory with sales invoices?", answer: "Yes. Link an existing inventory product and quantity to a sales invoice; saving the invoice adjusts the item's recorded stock." },
    ]}
  />;
}
