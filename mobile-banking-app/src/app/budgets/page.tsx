import { BudgetOverview } from "@/components/budgets/budget-overview";
import { SpendingInsights } from "@/components/insights/spending-insights";

export default function BudgetsPage() {
  return (
    <div className="space-y-6 pb-24 lg:space-y-8">
      <BudgetOverview />
      <SpendingInsights />
    </div>
  );
}
