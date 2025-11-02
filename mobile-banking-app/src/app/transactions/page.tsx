import { TransactionTable } from "@/components/transactions/transaction-table";

export default function TransactionsPage() {
  return (
    <div className="space-y-6 pb-24 lg:space-y-8">
      <TransactionTable />
    </div>
  );
}
