export interface BudgetDTO {
    id: number;
    category: string;
    limit: number;
    spent: number;
    percentage: number;
    warning: boolean;
}

export interface Budget {
    id?: number;
    category: string;
    amount: number;
}
