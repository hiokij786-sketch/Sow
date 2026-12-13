import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/invoice-management",
  "Invoice Management for Small Businesses",
  "Create and organize sales invoices in SowTools. Track payment status, record tax and discounts, print invoices, and link invoice quantities to inventory stock.",
);

export default function InvoiceManagementPage() {
  return <FeaturePage
    path="/invoice-management"
    eyebrow="INVOICE MANAGEMENT"
    title="Invoice management for small business sales"
    summary="Create clear sales and invoice records, follow paid and pending amounts, and keep invoice details connected to your SowTools business workspace."
    sectionTitle="Keep invoice details and payment status in one place."
    paragraphs={[
      "SowTools helps small teams record the details behind a sale: customer or company, description, invoice date, subtotal, optional discount, tax rate, payment method, and payment status. Use the sales workspace to review, search, edit, or export invoice records.",
      "When you need a shareable record, print an invoice or save it as a PDF from the invoice list. Mark a sale paid or keep it pending or overdue so the workspace reflects the status your team recorded. SowTools tracks invoice information; it does not process card or bank payments.",
      "If an invoice includes an item from your inventory, link the product and quantity. Saving the invoice updates the available stock, helping connect sales records with inventory management instead of maintaining separate counts.",
    ]}
    points={[
      { title: "Record the sale", text: "Keep customer, description, date, subtotal, discount, and tax details together." },
      { title: "Follow payment status", text: "Mark an invoice paid, pending, or overdue and review recorded totals." },
      { title: "Print or export", text: "Print or save an invoice as PDF, and export sales records as CSV." },
      { title: "Connect stock", text: "Link a product and quantity so saved invoice items update inventory." },
    ]}
    howToTitle="How to create and manage an invoice"
    howToSteps={[
      { title: "Enter customer and sale details", description: "Add the customer, description, invoice date, and subtotal." },
      { title: "Add optional calculations", description: "Enter any discount or tax rate that applies to the record." },
      { title: "Set status and stock", description: "Choose the payment status and optionally link a product and quantity." },
      { title: "Save and share a copy", description: "Save the invoice, then print it or use the browser's save-to-PDF option." },
    ]}
    faqs={[
      { question: "Can I create and print an invoice in SowTools?", answer: "Yes. You can create a sales invoice record and print it or save it as a PDF from the sales list." },
      { question: "Does SowTools process customer payments?", answer: "No. SowTools records invoice and payment status information; it does not process card or bank payments." },
      { question: "Can an invoice update inventory quantities?", answer: "Yes. When you link an inventory product and quantity to a sales invoice, saving the invoice adjusts that item's stock quantity." },
    ]}
  />;
}
