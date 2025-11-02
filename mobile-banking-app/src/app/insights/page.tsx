import { CashflowOverview } from "@/components/insights/cashflow-overview";
import { SpendingInsights } from "@/components/insights/spending-insights";

export default function InsightsPage() {
  return (
    <div className="space-y-6 pb-24 lg:space-y-8">
      <CashflowOverview />
      <SpendingInsights />
    </div>
  );
}
