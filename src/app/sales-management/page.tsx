import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/sales-management",
  "Sales Management Software for Small Teams",
  "Record sales, invoice details, payment status, and stock-linked quantities in SowTools. Review sales activity and export invoice records as CSV.",
);

export default function SalesManagementPage() {
  return (
    <FeaturePage
      path="/sales-management"
      eyebrow="SALES MANAGEMENT"
      title="Sales management software for small teams"
      summary="Keep customer, sale, invoice, and payment-status records together. Link sold products to inventory when you need recorded stock to change with a saved sale."
      sectionTitle="Build a clear record of each sale, from invoice to follow-up."
      paragraphs={[
        "Use the SowTools sales workspace to record the customer or company, sale description, date, subtotal, optional discount, tax rate, payment method, and payment status. Search and review sales records, update details, and export the list as CSV.",
        "Mark a record paid, pending, or overdue to show the status your team has recorded. SowTools does not collect or process card or bank payments, and its sales records are not a substitute for accounting or tax advice.",
        "For product sales, select an existing inventory item and quantity on the invoice. Saving the invoice adjusts that product's recorded stock, keeping the sales and inventory records connected. Amounts in the workspace currently display in PKR.",
      ]}
      points={[
        { title: "Record sale details", text: "Store customer, description, date, amounts, and payment method." },
        { title: "Track payment status", text: "Follow paid, pending, and overdue invoice records." },
        { title: "Connect product sales", text: "Link product quantities to invoices to adjust recorded stock." },
        { title: "Review and export", text: "Search the sales list and download records as CSV." },
      ]}
      howToTitle="How to record and review a sale"
      howToSteps={[
        { title: "Add the customer and sale", description: "Create an invoice record with the customer, description, date, and amount." },
        { title: "Add optional sale details", description: "Set a discount or tax rate, payment method, and current payment status." },
        { title: "Link an inventory item", description: "Choose an existing product and enter its quantity when the sale affects stock." },
        { title: "Save, follow up, or export", description: "Save the record, update its status when appropriate, and export sales as CSV." },
      ]}
      faqs={[
        { question: "Can SowTools manage sales and invoices?", answer: "Yes. It records sales and invoice details, payment status, amounts, and optional links to products in inventory." },
        { question: "Does SowTools take payments from customers?", answer: "No. SowTools stores the payment method and status entered by your team but does not process payments." },
        { question: "Can a sale reduce stock?", answer: "Yes. Link an inventory item and quantity to a sales invoice; saving the invoice adjusts its recorded stock." },
        { question: "Can I export sales records?", answer: "Yes. Sales records can be exported as a CSV file from the workspace." },
      ]}
    />
  );
}
