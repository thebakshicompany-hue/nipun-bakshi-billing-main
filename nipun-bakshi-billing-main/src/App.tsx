import { useState } from 'react';
import { InvoiceForm } from './components/InvoiceForm';
import { InvoicePreview } from './components/InvoicePreview';
import { Invoice } from './types';

function App() {
  const [invoice, setInvoice] = useState<Invoice>({
    id: `2026/JARDCL/PIL/${new Date().getFullYear()}`,
    date: new Date().toISOString().split('T')[0],
    subject: '',
    client: {
      id: '1',
      name: '',
      address: ''
    },
    items: [],
    subtotal: 0,
    clerkage: 0,
    typingCost: 0,
    miscExpenses: 0,
    total: 0
  });

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar / Form Area */}
      <div className="w-full md:w-[400px] lg:w-[450px] flex-shrink-0 h-screen overflow-hidden border-r border-slate-300 no-print">
        <InvoiceForm invoice={invoice} setInvoice={setInvoice} />
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 h-screen overflow-y-auto bg-slate-200 p-4 md:p-8 flex justify-center print:p-0 print:h-auto print:overflow-visible print:bg-white">
        <InvoicePreview invoice={invoice} />
      </div>
    </div>
  );
}

export default App;
