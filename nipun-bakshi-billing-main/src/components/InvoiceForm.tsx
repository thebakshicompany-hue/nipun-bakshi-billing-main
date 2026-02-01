import React, { useState } from 'react';
import { Invoice, InvoiceItem, FeeScheduleItem } from '../types';
import { FEE_SCHEDULE } from '../data/feeSchedule';
import { Plus, Trash2, Printer, Download, FileText as FileTextIcon } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { asBlob } from 'html-docx-js-typescript';
import { saveAs } from 'file-saver';

interface InvoiceFormProps {
    invoice: Invoice;
    setInvoice: React.Dispatch<React.SetStateAction<Invoice>>;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({ invoice, setInvoice }) => {
    const [selectedFeeId, setSelectedFeeId] = useState<number | "">("");

    const updateClient = (field: string, value: string) => {
        setInvoice(prev => ({
            ...prev,
            client: { ...prev.client, [field]: value }
        }));
    };

    const addItem = () => {
        if (selectedFeeId === "") return;
        const feeItem = FEE_SCHEDULE.find(f => f.id === selectedFeeId);
        if (!feeItem) return;

        const newItem: InvoiceItem = {
            id: Math.random().toString(36).substr(2, 9),
            description: feeItem.description,
            amount: feeItem.amount || 0,
            date: new Date().toISOString().split('T')[0]
        };

        setInvoice(prev => {
            const newItems = [...prev.items, newItem];
            return recalculateTotals(prev, newItems);
        });
        setSelectedFeeId("");
    };

    const updateItem = (index: number, field: keyof InvoiceItem, value: any) => {
        const newItems = [...invoice.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setInvoice(prev => recalculateTotals(prev, newItems));
    };

    const removeItem = (index: number) => {
        const newItems = invoice.items.filter((_, i) => i !== index);
        setInvoice(prev => recalculateTotals(prev, newItems));
    };

    const recalculateTotals = (prev: Invoice, items: InvoiceItem[]) => {
        const subtotal = items.reduce((sum, item) => sum + Number(item.amount), 0);
        const clerkage = Math.round(subtotal * 0.10);
        const typingCost = prev.typingCost || 0;
        const miscExpenses = prev.miscExpenses || 0;
        const total = subtotal + clerkage + typingCost + miscExpenses;

        return {
            ...prev,
            items,
            subtotal,
            clerkage,
            total
        };
    };

    const updateExpenses = (field: 'typingCost' | 'miscExpenses', value: number) => {
        setInvoice(prev => {
            const newState = { ...prev, [field]: value };
            // Recalculate basic total
            const subtotal = prev.subtotal;
            const clerkage = prev.clerkage;
            const total = subtotal + clerkage + (field === 'typingCost' ? value : prev.typingCost) + (field === 'miscExpenses' ? value : prev.miscExpenses);
            return { ...newState, total };
        });
    };

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPDF = () => {
        const element = document.getElementById('invoice-preview');
        const opt = {
            margin: 0,
            filename: `Invoice_${invoice.id}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    const handleDownloadWord = async () => {
        const element = document.getElementById('invoice-preview');
        if (!element) return;

        const content = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <style>
                    body { font-family: 'Times New Roman', serif; }
                    table { border-collapse: collapse; width: 100%; }
                    th, td { border: 1px solid black; padding: 8px; }
                    .text-right { text-align: right; }
                    .text-center { text-align: center; }
                    .font-bold { font-weight: bold; }
                    .underline { text-decoration: underline; }
                </style>
            </head>
            <body>
                ${element.innerHTML}
            </body>
            </html>
        `;

        const converted = await asBlob(content);
        saveAs(converted, `Invoice_${invoice.id}.docx`);
    };

    return (
        <div className="bg-slate-50 p-6 rounded-lg shadow-sm space-y-8 no-print h-full overflow-y-auto">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold font-heading text-slate-800">Invoice Details</h2>
                <div className="flex gap-2">
                    <button onClick={handlePrint} className="btn-primary bg-slate-800 flex items-center gap-2">
                        <Printer size={18} /> Print
                    </button>
                    <button onClick={handleDownloadPDF} className="btn-primary flex items-center gap-2">
                        <Download size={18} /> PDF
                    </button>
                    <button onClick={handleDownloadWord} className="btn-primary bg-blue-700 flex items-center gap-2">
                        <FileTextIcon size={18} /> Word
                    </button>
                </div>
            </div>

            {/* Invoice Meta */}
            <section className="grid grid-cols-2 gap-4">
                <div>
                    <label className="label-text">Invoice No.</label>
                    <input
                        type="text"
                        className="input-field"
                        value={invoice.id}
                        onChange={(e) => setInvoice({ ...invoice, id: e.target.value })}
                    />
                </div>
                <div>
                    <label className="label-text">Date</label>
                    <input
                        type="date"
                        className="input-field"
                        value={invoice.date}
                        onChange={(e) => setInvoice({ ...invoice, date: e.target.value })}
                    />
                </div>
            </section>

            {/* Client Info */}
            <section className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-semibold font-heading text-slate-700">Client Information</h3>
                <div>
                    <label className="label-text">Client Name</label>
                    <input
                        type="text"
                        className="input-field"
                        value={invoice.client.name}
                        onChange={(e) => updateClient('name', e.target.value)}
                        placeholder="M/s. Jharkhand Accelerated..."
                    />
                </div>
                <div>
                    <label className="label-text">Address</label>
                    <textarea
                        className="input-field h-24"
                        value={invoice.client.address}
                        onChange={(e) => updateClient('address', e.target.value)}
                        placeholder="Full Address..."
                    />
                </div>
                <div>
                    <label className="label-text">Subject</label>
                    <textarea
                        className="input-field h-16"
                        value={invoice.subject}
                        onChange={(e) => setInvoice({ ...invoice, subject: e.target.value })}
                        placeholder="W.P. (PIL) No...."
                    />
                </div>
            </section>

            {/* Items */}
            <section className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-semibold font-heading text-slate-700">Fee Schedule Items</h3>

                <div className="flex gap-2">
                    <select
                        className="input-field"
                        value={selectedFeeId}
                        onChange={(e) => setSelectedFeeId(Number(e.target.value))}
                    >
                        <option value="">Select a service...</option>
                        {FEE_SCHEDULE.map(item => (
                            <option key={item.id} value={item.id}>
                                {item.description.substring(0, 60)}... ({item.amount ? `₹${item.amount}` : 'Custom'})
                            </option>
                        ))}
                    </select>
                    <button onClick={addItem} className="btn-primary bg-emerald-600 hover:bg-emerald-700">
                        <Plus size={20} />
                    </button>
                </div>

                <div className="space-y-3">
                    {invoice.items.map((item, index) => (
                        <div key={index} className="bg-white p-3 rounded border border-slate-200 text-sm space-y-2">
                            <textarea
                                className="input-field text-sm"
                                rows={2}
                                value={item.description}
                                onChange={(e) => updateItem(index, 'description', e.target.value)}
                            />
                            <div className="flex gap-2">
                                <input
                                    type="date"
                                    className="input-field w-auto"
                                    value={item.date || ''}
                                    onChange={(e) => updateItem(index, 'date', e.target.value)}
                                />
                                <input
                                    type="number"
                                    className="input-field"
                                    value={item.amount}
                                    onChange={(e) => updateItem(index, 'amount', Number(e.target.value))}
                                />
                                <button onClick={() => removeItem(index)} className="text-red-500 hover:text-red-700 p-2">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Expenses */}
            <section className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-semibold font-heading text-slate-700">Additional Expenses</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label-text">Typing Cost</label>
                        <input
                            type="number"
                            className="input-field"
                            value={invoice.typingCost}
                            onChange={(e) => updateExpenses('typingCost', Number(e.target.value))}
                        />
                    </div>
                    <div>
                        <label className="label-text">Misc/Court Fees</label>
                        <input
                            type="number"
                            className="input-field"
                            value={invoice.miscExpenses}
                            onChange={(e) => updateExpenses('miscExpenses', Number(e.target.value))}
                        />
                    </div>
                </div>

                <div className="bg-slate-100 p-4 rounded text-right">
                    <div className="flex justify-between text-sm">
                        <span>Subtotal:</span>
                        <span>₹{invoice.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Clerkage (10%):</span>
                        <span>₹{invoice.clerkage}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-slate-300">
                        <span>Total:</span>
                        <span>₹{invoice.total}</span>
                    </div>
                </div>
            </section>
        </div>
    );
};
