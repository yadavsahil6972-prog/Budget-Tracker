export interface Category {
  id: string;
  name: string;
  icon: string; // Changed from Icon type to string
  color: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  amount: number;
}

export interface Expense {
  id: string;
  categoryId: string;
  description: string;
  amount: number;
  date: string; // ISO 8601 format: "YYYY-MM-DD"
}
