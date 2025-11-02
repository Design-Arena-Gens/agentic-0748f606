import { BillList } from "@/components/bills/bill-list";
import { BillPaymentForm } from "@/components/bills/bill-payment-form";

export default function BillsPage() {
  return (
    <div className="grid gap-6 pb-24 lg:grid-cols-[1.6fr,1fr] lg:gap-8">
      <BillList />
      <BillPaymentForm />
    </div>
  );
}
