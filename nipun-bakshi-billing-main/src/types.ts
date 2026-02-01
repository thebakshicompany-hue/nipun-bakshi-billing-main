export interface Client {
  id: string;
  name: string;
  address: string;
  panHeader?: string; // e.g., "PAN No. ..."
}

export interface FeeScheduleItem {
  id: number;
  description: string;
  amount: number | null; // null if it needs custom input or calculation logic
  isPercentage?: boolean; // For things like clerkage
}

export interface InvoiceItem {
  id: string;
  description: string;
  date?: string; // Optional date for the service
  amount: number;
}

export interface Invoice {
  id: string; // Invoice No.
  date: string;
  dueDate?: string;
  client: Client;
  subject: string;
  items: InvoiceItem[];
  subtotal: number;
  clerkage: number; // 10%
  typingCost: number;
  miscExpenses: number;
  total: number;
}
