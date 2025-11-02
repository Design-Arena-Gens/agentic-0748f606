import { AccountSummary } from "@/components/dashboard/account-summary";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { GoalTracker } from "@/components/goals/goal-tracker";
import { NotificationFeed } from "@/components/notifications/notification-feed";

export default function DashboardPage() {
  return (
    <div className="space-y-6 pb-24 lg:space-y-8">
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr] lg:gap-8">
        <div className="space-y-6 lg:space-y-8">
          <AccountSummary />
          <QuickActions />
          <RecentTransactions />
        </div>
        <div className="space-y-6 lg:space-y-8">
          <GoalTracker />
          <NotificationFeed />
        </div>
      </div>
    </div>
  );
}
