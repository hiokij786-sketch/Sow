import { createPublicPageMetadata } from "@/lib/seo";
import FeaturePage from "../feature-page";

export const metadata = createPublicPageMetadata(
  "/inventory-management",
  "Inventory Management for Small Businesses",
  "Track products, SKUs, categories, prices, and stock quantities in SowTools. Link products to sales invoices to keep inventory counts updated.",
);

export default function InventoryManagementPage() {
  return <FeaturePage
    path="/inventory-management"
    eyebrow="INVENTORY MANAGEMENT"
    title="Small business inventory management, connected to sales"
    summary="Keep a practical product catalogue in SowTools with item codes, categories, unit prices, and stock quantities—then connect stock to sales invoices."
    sectionTitle="Know what is in your product list and what needs attention."
    paragraphs={[
      "SowTools inventory management gives your team one place to record product names, SKU or item codes, categories, quantities on hand, and unit prices. Search the catalogue, review stock status, edit product details, and export your inventory list as a CSV file.",
      "When you create a sales invoice, you can choose an existing inventory item and enter its quantity. Saving that invoice reduces the recorded stock, helping keep sales and product counts in sync. If you edit or remove a linked invoice, the associated stock is adjusted as well.",
      "This is a straightforward inventory tracker for business teams that need a shared view of listed products and their recorded quantities. It is not a warehouse scanning or supplier purchasing system, so only counts and details entered in the workspace are reflected.",
    ]}
    points={[
      { title: "Organize products", text: "Record product names, SKU or item codes, and categories." },
      { title: "Track stock quantities", text: "See quantities on hand and identify low or out-of-stock items." },
      { title: "Connect to invoices", text: "Deduct linked product quantities when sales invoices are saved." },
      { title: "Export your catalogue", text: "Download product and stock records as a CSV file." },
    ]}
    howToTitle="How to manage products and stock"
    howToSteps={[
      { title: "Add a product", description: "Enter the product name, item code, category, price, and starting quantity." },
      { title: "Review stock levels", description: "Search the catalogue and check quantities or low-stock statuses." },
      { title: "Link products to sales", description: "Choose the product and quantity on an invoice when a sale affects stock." },
      { title: "Export a copy", description: "Download your product and stock list as CSV for additional review." },
    ]}
    faqs={[
      { question: "What inventory details can I track?", answer: "SowTools stores product name, SKU or item code, category, stock quantity, unit price, and stock status." },
      { question: "Does stock update when I save an invoice?", answer: "If you link an inventory item and quantity to a sales invoice, saving the invoice reduces that item's recorded stock." },
      { question: "Can I export my inventory list?", answer: "Yes. Inventory records can be exported as a CSV file from the workspace." },
    ]}
  />;
}
