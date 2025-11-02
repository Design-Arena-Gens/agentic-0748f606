import { TransferForm } from "@/components/transfers/transfer-form";
import { TransferInsights } from "@/components/transfers/transfer-insights";

export default function TransfersPage() {
  return (
    <div className="grid gap-6 pb-24 lg:grid-cols-[2fr,1fr] lg:gap-8">
      <TransferForm />
      <TransferInsights />
    </div>
  );
}
