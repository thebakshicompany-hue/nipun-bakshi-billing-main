# Billing Application User Manual

## Overview
This application helps Advocate Nipun Bakshi generate professional invoices, calculate fees based on a preset schedule, and export to PDF or print.

## Getting Started

### 1. Installation
The necessary dependencies have been installed. If you move the project, run:
```bash
npm install
```

### 2. Running the Application
To start the billing software:
```bash
npm run dev
```
Then open your browser to the URL shown (usually `http://localhost:5173`).

## Usage Guide

### Invoice Generation
1.  **Client Info**: Enter the client's name and address on the left panel.
2.  **Invoice Meta**: The Invoice No. is auto-generated (editable). Select the Date.
3.  **Adding Items**:
    - Select a service from the "Fee Schedule Items" dropdown.
    - Click the **+** button.
    - The item will appear in the list. You can edit the description, date, or amount.
4.  **Expenses**:
    - Enter "Typing Cost" or "Misc/Court Fees" if applicable.
    - The **Subtotal**, **Clerkage (10%)**, and **Total** are calculated automatically.

### Exporting
- **Print**: Click the **Print** button. The browser's print dialog will open. The invoice is styled to fit perfectly on A4 paper, hiding all buttons and inputs.
- **PDF**: Click **Download PDF** to save a copy to your computer.
- **Word**: Click **Export Word** to download the invoice as a `.docx` file for editing in Microsoft Word.

### Fee Schedule
The fee schedule is pre-loaded based on your requirements. To update rates, edit the file:
`src/data/feeSchedule.ts`

## Troubleshooting
- **PDF Formatting**: If the PDF looks cut off, try using the "Print" button and "Save as PDF" from the browser dialog for the best native results.
