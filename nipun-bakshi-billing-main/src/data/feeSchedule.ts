import { FeeScheduleItem } from '../types';

export const FEE_SCHEDULE: FeeScheduleItem[] = [
    {
        id: 1,
        description: "Fee per appearance before the High Court on Effective dates.",
        amount: 35000.00
    },
    {
        id: 2,
        description: "Fee per appearance before the High Court on non effective dates.",
        amount: 7500.00
    },
    {
        id: 3,
        description: "Fee per appearance before District Courts or Labour Court on effective dates.",
        amount: 15000.00
    },
    {
        id: 4,
        description: "Fee per appearance before District Courts or Labour Court on non effective dates.",
        amount: 7500.00
    },
    {
        id: 5,
        description: "Fee for drafting writ petition, counter affidavit, memo of appeal, civil revision or other pleadings in the High Court.",
        amount: 21000.00
    },
    {
        id: 6,
        description: "Fee for drafting plaint, written statement, rejoinder and similar pleadings before District Courts/Labour Court. Fee for drafting deeds, agreements etc.",
        amount: 12500.00
    },
    {
        id: 7,
        description: "Fee for drafting miscellaneous petitions, applications, charge-sheets etc.",
        amount: 5500.00
    },
    {
        id: 8,
        description: "Fee for written opinions.",
        amount: 7500.00
    },
    {
        id: 9,
        description: "Fee for discussion and conference.",
        amount: 4200.00
    },
    {
        id: 10,
        description: "Fee for going out of station @Rs.25,000.00 per day beginning from the date of leaving Ranchi and till date of returning to Ranchi subject to minimum of Rs.50,000.00 (Travelling, boarding and lodging expenses as per actuals).",
        amount: null // Special handling required
    }
];
