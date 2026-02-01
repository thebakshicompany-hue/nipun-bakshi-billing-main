import React, { useMemo } from 'react';
import { Invoice } from '../types';

interface InvoicePreviewProps {
    invoice: Invoice;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
    const amountInWords = useMemo(() => {
        // Basic implementation - for production, use a library like 'number-to-words'
        // or a custom function for Indian numbering system
        return "See helper function below for full implementation";
    }, [invoice.total]);

    // Helper to format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    };

    return (
        <div id="invoice-preview" className="bg-white p-8 max-w-[210mm] mx-auto text-black font-serif text-sm relative">
            {/* Header */}
            <div className="flex justify-between items-start mb-6 border-b-2 border-black pb-4">
                <div className="text-left">
                    <h1 className="text-2xl font-bold uppercase tracking-wide font-sans">Nipun Bakshi</h1>
                    <h2 className="text-xl font-bold uppercase tracking-widest mb-1 font-sans">Advocate</h2>
                    <div className="text-xs font-semibold leading-relaxed">
                        <p>Chamber: A/15 Lawyers'</p>
                        <p>Chambers Building,</p>
                        <p>Jharkhand High Court.</p>
                    </div>
                </div>
                <div className="text-right text-xs font-medium leading-relaxed">
                    <p>Office & Residence: Bakshi House,</p>
                    <p>6 Purulia Road, Ranchi – 834001.</p>
                    <p>Phones: 9939174546, 7004314861</p>
                    <p>Emails: <a href="mailto:bakshi.nipun@gmail.com" className="text-blue-700 underline">bakshi.nipun@gmail.com</a></p>
                </div>
            </div>

            {/* Invoice Meta */}
            <div className="flex justify-between items-center mb-6">
                <div className="font-bold underline text-sm">
                    Invoice No.{invoice.id}
                </div>
                <div className="font-bold text-sm">
                    {new Date(invoice.date).toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' }).split('/').join('.')}
                </div>
            </div>

            <div className="text-center font-bold text-2xl mb-8 uppercase font-sans tracking-wider">
                INVOICE
            </div>

            {/* Client Info */}
            <div className="mb-6 ml-12">
                <p className="font-bold mb-1">To,</p>
                <div className="font-bold">
                    <p>{invoice.client.name}</p>
                    <p className="whitespace-pre-line">{invoice.client.address}</p>
                </div>
            </div>

            {/* Subject */}
            <div className="mb-6">
                <p className="font-bold">
                    <span className="underline">Subject:</span> <span className="underline">{invoice.subject}</span>
                </p>
            </div>

            {/* Table */}
            <div className="mb-4">
                <table className="w-full border-collapse border border-black">
                    <thead>
                        <tr>
                            <th className="border border-black p-2 w-16 text-center align-top">Sl. No.</th>
                            <th className="border border-black p-2 text-center align-top">Particulars</th>
                            <th className="border border-black p-2 w-32 text-center align-top">Amount<br />(Rs.)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoice.items.map((item, index) => (
                            <tr key={index}>
                                <td className="border-l border-r border-black p-2 text-center align-top">{index + 1}.</td>
                                <td className="border-l border-r border-black p-2 text-justify align-top">
                                    {item.description} {item.date && `on ${item.date}`}
                                </td>
                                <td className="border-l border-r border-black p-2 text-right align-top font-medium">
                                    {formatCurrency(item.amount)}
                                </td>
                            </tr>
                        ))}

                        {/* Subtotal Row */}
                        <tr className="border-t border-black">
                            <td className="border-l border-r border-transparent p-1"></td>
                            <td className="border-l border-r border-black p-1 text-right font-bold">Total</td>
                            <td className="border-l border-r border-black p-1 text-right font-bold">{formatCurrency(invoice.subtotal)}</td>
                        </tr>

                        {/* Reimbursements / Clerkage */}
                        <tr className="border-t border-black">
                            <td className="border-l border-r border-black p-2 text-center font-bold">{invoice.items.length + 1}.</td>
                            <td className="border-l border-r border-black p-2 font-bold">Reimbursement of expenses incurred on:-</td>
                            <td className="border-l border-r border-black p-2"></td>
                        </tr>

                        <tr>
                            <td className="border-l border-r border-black p-2 text-center">(i)</td>
                            <td className="border-l border-r border-black p-2">Clerkage @ 10% of fee.</td>
                            <td className="border-l border-r border-black p-2 text-right">{formatCurrency(invoice.clerkage)}</td>
                        </tr>

                        {invoice.typingCost > 0 && (
                            <tr>
                                <td className="border-l border-r border-black p-2 text-center">(ii)</td>
                                <td className="border-l border-r border-black p-2">Typing cost of the Counter Affidavit.</td>
                                <td className="border-l border-r border-black p-2 text-right">{formatCurrency(invoice.typingCost)}</td>
                            </tr>
                        )}

                        {invoice.miscExpenses > 0 && (
                            <tr>
                                <td className="border-l border-r border-black p-2 text-center">(iii)</td>
                                <td className="border-l border-r border-black p-2">Cost of affidavit, court fee, etc.</td>
                                <td className="border-l border-r border-black p-2 text-right">{formatCurrency(invoice.miscExpenses)}</td>
                            </tr>
                        )}

                        {/* Net Payable */}
                        <tr className="border-t border-b border-black font-bold text-lg">
                            <td className="border-r border-black" colSpan={2}>
                                <div className="text-right p-2 pr-4">NET PAYABLE AMOUNT...</div>
                            </td>
                            <td className="border-l border-black p-2 text-right">
                                {formatCurrency(invoice.total)}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Amount in words */}
            <div className="mb-12 font-bold text-center">
                (Rupees {converter.toWords(invoice.total)} Only)
            </div>

            {/* Bottom Footer */}
            <div className="flex justify-between items-end mt-12">
                <div className="text-xs font-semibold">
                    <p>E.& O.E.</p>
                    <div className="flex mt-1">
                        <p className="mr-2">N.B. :</p>
                        <div>
                            <p>PAN No. {invoice.client.panHeader || "AMOPB9983H"}</p>
                            <p className="mt-1 max-w-sm">
                                Payment may be made by NEFT to my account in HDFC Bank, Ranchi, A/C No. 01501000012791
                                <br />IFSC: HDFC0000150
                            </p>
                        </div>
                    </div>
                </div>
                <div className="text-center">
                    <div className="h-16"></div> {/* Space for signature */}
                    <p className="font-bold">(Nipun Bakshi)</p>
                    <p>Advocate</p>
                </div>
            </div>
        </div>
    );
};

// Simple Number to Words Converter for Indian Locale (Placeholder - improve for production)
const converter = {
    toWords: (n: number) => {
        // This is a naive implementation. For real usage, use 'to-words' package or strict logic
        const num = Math.round(n);
        const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
        const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

        if ((num.toString()).length > 9) return 'overflow';
        const n_array = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
        if (!n_array) return "";
        let str = '';
        str += (Number(n_array[1]) != 0) ? (a[Number(n_array[1])] || b[n_array[1][0]] + ' ' + a[n_array[1][1]]) + 'Crore ' : '';
        str += (Number(n_array[2]) != 0) ? (a[Number(n_array[2])] || b[n_array[2][0]] + ' ' + a[n_array[2][1]]) + 'Lakh ' : '';
        str += (Number(n_array[3]) != 0) ? (a[Number(n_array[3])] || b[n_array[3][0]] + ' ' + a[n_array[3][1]]) + 'Thousand ' : '';
        str += (Number(n_array[4]) != 0) ? (a[Number(n_array[4])] || b[n_array[4][0]] + ' ' + a[n_array[4][1]]) + 'Hundred ' : '';
        str += (Number(n_array[5]) != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n_array[5])] || b[n_array[5][0]] + ' ' + a[n_array[5][1]]) : '';
        return str.trim();
    }
};
