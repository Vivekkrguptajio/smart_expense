export interface Income {
    id: number;
    amount: number;
    source: string;
    description: string;
    incomeDate: string;
    userId: number;
}

export interface Teacher {
    id: number;
    name: string;
    subject: string;
}
