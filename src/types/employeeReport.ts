export interface EmployeeSalesSummary {
  invoice_count: number;
  total_sales: number;
  total_refunds: number;
  net_sales: number;
  void_count: number;
}

export interface EmployeeSalesListItem extends EmployeeSalesSummary {
  id: number;
  name: string;
}

export interface EmployeeSalesInvoice {
  id: number;
  invoice_number?: string;
  date: string;
  time?: string;
  total: number;
  refund_amount?: number;
  payment_method?: string;
  payment_status?: string;
  status?: string;
}

export interface EmployeeSalesReportData {
  employee: {
    id: number;
    name: string;
  };
  from: string;
  to: string;
  summary: EmployeeSalesSummary;
  invoices: EmployeeSalesInvoice[];
}
