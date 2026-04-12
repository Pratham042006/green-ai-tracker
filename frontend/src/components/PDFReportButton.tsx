import { FileText } from "lucide-react";
import type { Transaction } from "./TransactionHistory";
import type { MarketplaceData } from "@/lib/api";
import { getActiveCompanySession } from "@/lib/companySession";

const generatePDFReport = (
  creditsBought: number,
  transactions: Transaction[],
  marketplaceData: MarketplaceData | null,
) => {
  const session = getActiveCompanySession();
  const totalEmissionsKg = marketplaceData?.total_emissions_kg ?? 0;
  const totalEmissionsGrams = totalEmissionsKg * 1000;
  const totalOffsetGrams = creditsBought;
  const totalOffsetKg = totalOffsetGrams / 1000;
  const netFootprintGrams = Math.max(0, totalEmissionsGrams - totalOffsetGrams);
  const netFootprintKg = netFootprintGrams / 1000;
  const totalCreditsNeeded = marketplaceData?.total_credits ?? 0;
  const score = totalCreditsNeeded > 0
    ? Math.round(40 + Math.min(1, creditsBought / totalCreditsNeeded) * 60)
    : 100;
  const now = new Date().toLocaleString("en-IN");

  const txRows = transactions
    .slice(0, 15)
    .map(
      (tx) =>
        `<tr>
          <td style="padding:8px;border-bottom:1px solid #2a4a3a;font-family:monospace;font-size:11px;">${tx.hash}</td>
          <td style="padding:8px;border-bottom:1px solid #2a4a3a;">${tx.action}</td>
          <td style="padding:8px;border-bottom:1px solid #2a4a3a;color:${tx.co2.startsWith("-") ? "#34d399" : "#f87171"};font-family:monospace;">${tx.co2}</td>
          <td style="padding:8px;border-bottom:1px solid #2a4a3a;color:#94a3b8;">${tx.time}</td>
        </tr>`
    )
    .join("");

  const html = `
    <html>
    <head><title>Green AI Tracker Report</title></head>
    <body style="font-family:'Segoe UI',Arial,sans-serif;background:#0d1f17;color:#d1fae5;padding:40px;max-width:800px;margin:0 auto;">
      <div style="text-align:center;margin-bottom:30px;">
        <h1 style="color:#34d399;margin:0;font-size:28px;">⚡ Green AI Tracker Report</h1>
        <p style="color:#6b8f7b;margin-top:6px;">Generated: ${now}</p>
        <p style="color:#6b8f7b;margin-top:6px;">
          ${(session?.companyName || "Unknown Company")} · ${(session?.llmName || "Unknown LLM")}
        </p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:30px;">
        <div style="background:#132b20;border:1px solid #1e4a35;border-radius:12px;padding:20px;">
          <p style="color:#6b8f7b;margin:0 0 4px;">Total Emissions</p>
          <p style="font-size:28px;font-weight:bold;margin:0;font-family:monospace;">${totalEmissionsGrams.toFixed(3)} g CO₂</p>
          <p style="color:#6b8f7b;margin-top:6px;">${totalEmissionsKg.toExponential(3)} kg CO₂</p>
        </div>
        <div style="background:#132b20;border:1px solid #1e4a35;border-radius:12px;padding:20px;">
          <p style="color:#6b8f7b;margin:0 0 4px;">Credits Purchased</p>
          <p style="font-size:28px;font-weight:bold;margin:0;color:#34d399;font-family:monospace;">${creditsBought}</p>
        </div>
        <div style="background:#132b20;border:1px solid #1e4a35;border-radius:12px;padding:20px;">
          <p style="color:#6b8f7b;margin:0 0 4px;">Total Offset</p>
          <p style="font-size:28px;font-weight:bold;margin:0;color:#34d399;font-family:monospace;">${totalOffsetGrams.toFixed(1)} g CO₂</p>
          <p style="color:#6b8f7b;margin-top:6px;">${totalOffsetKg.toFixed(6)} kg CO₂</p>
        </div>
        <div style="background:#132b20;border:1px solid #1e4a35;border-radius:12px;padding:20px;">
          <p style="color:#6b8f7b;margin:0 0 4px;">Net Footprint</p>
          <p style="font-size:28px;font-weight:bold;margin:0;color:${netFootprintGrams <= 0 ? "#34d399" : "#f87171"};font-family:monospace;">${netFootprintGrams.toFixed(1)} g CO₂</p>
          <p style="color:#6b8f7b;margin-top:6px;">${netFootprintKg.toExponential(3)} kg CO₂</p>
        </div>
      </div>

      <div style="background:#132b20;border:1px solid #1e4a35;border-radius:12px;padding:20px;margin-bottom:30px;text-align:center;">
        <p style="color:#6b8f7b;margin:0 0 8px;">Green AI Score</p>
        <p style="font-size:48px;font-weight:bold;margin:0;color:#34d399;">${score}/100</p>
        <p style="color:#6b8f7b;margin-top:4px;">${score >= 90 ? "Excellent! 🌟" : score >= 75 ? "Good progress 🌱" : "Room to improve 💡"}</p>
      </div>

      ${
        transactions.length > 0
          ? `<h2 style="color:#34d399;font-size:18px;margin-bottom:12px;">Recent Transactions</h2>
             <table style="width:100%;border-collapse:collapse;font-size:13px;">
               <thead><tr style="color:#6b8f7b;text-align:left;">
                 <th style="padding:8px;border-bottom:2px solid #1e4a35;">Hash</th>
                 <th style="padding:8px;border-bottom:2px solid #1e4a35;">Action</th>
                 <th style="padding:8px;border-bottom:2px solid #1e4a35;">CO₂</th>
                 <th style="padding:8px;border-bottom:2px solid #1e4a35;">Time</th>
               </tr></thead>
               <tbody>${txRows}</tbody>
             </table>`
          : ""
      }

      <div style="text-align:center;margin-top:40px;padding-top:20px;border-top:1px solid #1e4a35;">
        <p style="color:#6b8f7b;font-size:12px;">Green AI Tracker · Blockchain-Verified Carbon Tracking · Polygon Testnet</p>
      </div>
    </body>
    </html>
  `;

  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  }
};

const PDFReportButton = ({
  creditsBought,
  transactions,
  marketplaceData,
}: {
  creditsBought: number;
  transactions: Transaction[];
  marketplaceData: MarketplaceData | null;
}) => (
  <button
    onClick={() => generatePDFReport(creditsBought, transactions, marketplaceData)}
    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 transition-all"
  >
    <FileText className="w-4 h-4" />
    Download Report
  </button>
);

export default PDFReportButton;
