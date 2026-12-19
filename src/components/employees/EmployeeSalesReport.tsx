import { useCallback, useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/apiClient";
import { printEmployeeReport } from "@/lib/employeeReportPrinter";
import { useToast } from "@/hooks/use-toast";
import type { EmployeeSalesListItem, EmployeeSalesReportData } from "@/types/employeeReport";
import { Calendar, User, Search, FileText, Printer, Loader2 } from "lucide-react";

const paymentLabels: Record<string, string> = {
  cash: "نقدي",
  card: "بطاقة",
  mixed: "مختلط",
};

function getMonthRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const fmt = (d: Date) => {
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${month}-${day}`;
  };
  return { from: fmt(from), to: fmt(to) };
}

const defaultRange = getMonthRange();

const EmployeeSalesReport = () => {
  const { toast } = useToast();
  const [employees, setEmployees] = useState<EmployeeSalesListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState(defaultRange.from);
  const [dateTo, setDateTo] = useState(defaultRange.to);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeSalesListItem | null>(null);
  const [report, setReport] = useState<EmployeeSalesReportData | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const loadEmployees = useCallback(async () => {
    if (!dateFrom || !dateTo) {
      toast({
        title: "تنبيه",
        description: "يرجى تحديد تاريخ البداية والنهاية",
        variant: "destructive",
      });
      return;
    }

    if (dateFrom > dateTo) {
      toast({
        title: "تنبيه",
        description: "تاريخ البداية يجب أن يكون قبل تاريخ النهاية",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const data = await apiClient<{ employees: EmployeeSalesListItem[] }>(
        `/reports/employees?from=${dateFrom}&to=${dateTo}`
      );
      setEmployees(data.employees || []);
    } catch {
      toast({
        title: "خطأ",
        description: "تعذر تحميل تقارير الموظفين",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [dateFrom, dateTo, toast]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const filteredEmployees = useMemo(() => {
    if (!search.trim()) return employees;
    const q = search.trim().toLowerCase();
    return employees.filter((employee) => employee.name.toLowerCase().includes(q));
  }, [employees, search]);

  const openReport = async (employee: EmployeeSalesListItem) => {
    setSelectedEmployee(employee);
    setDialogOpen(true);
    setReport(null);
    setReportLoading(true);
    try {
      const data = await apiClient<{ report: EmployeeSalesReportData }>(
        `/reports/employees/${employee.id}?from=${dateFrom}&to=${dateTo}`
      );
      setReport(data.report);
    } catch {
      toast({
        title: "خطأ",
        description: "تعذر تحميل تقرير الموظف",
        variant: "destructive",
      });
      setDialogOpen(false);
    } finally {
      setReportLoading(false);
    }
  };

  const fmtMoney = (n: number | null | undefined) => `${Number(n ?? 0).toFixed(2)} ج`;

  return (
    <div className="flex flex-col h-full min-h-0 gap-3 antialiased" dir="rtl">
      <div className="shrink-0 px-1">
        <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">تقارير الموظفين</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">فواتير كل موظف وإجمالي مبيعاته</p>
      </div>

      <div className="sticky top-0 z-40 shrink-0 isolate rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm p-3 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="space-y-1 lg:col-span-2">
            <Label className="text-[10px] font-bold text-slate-400">بحث</Label>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="اسم الموظف..."
                className="h-10 pr-9 rounded-xl text-sm"
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold text-slate-400">من تاريخ</Label>
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="h-10 rounded-xl text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] font-bold text-slate-400">إلى تاريخ</Label>
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="h-10 rounded-xl text-sm"
            />
          </div>
        </div>
        <div className="mt-2 flex justify-end">
          <Button
            onClick={loadEmployees}
            disabled={loading}
            className="h-10 bg-blue-600 hover:bg-blue-700 font-bold rounded-xl gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            {loading ? "جاري التحميل..." : "تحديث التقرير"}
          </Button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain pb-1 space-y-2">
        {loading ? (
          <div className="min-h-[200px] flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : filteredEmployees.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-10 text-center text-sm font-bold text-slate-400">
            لا يوجد موظفون
          </div>
        ) : (
          filteredEmployees.map((employee) => (
            <button
              key={employee.id}
              type="button"
              onClick={() => openReport(employee)}
              className="w-full text-right rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 sm:p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-sm text-slate-900 dark:text-white">{employee.name}</span>
                    <Badge variant="secondary" className="text-[10px]">
                      {employee.invoice_count} فاتورة
                    </Badge>
                  </div>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-xs">
                    <div>
                      <span className="text-slate-400">إجمالي المبيعات: </span>
                      <span className="font-bold">{fmtMoney(employee.total_sales)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">المرتجعات: </span>
                      <span className="font-bold">{fmtMoney(employee.total_refunds)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">الصافي: </span>
                      <span className="font-black text-blue-600">{fmtMoney(employee.net_sales)}</span>
                    </div>
                  </div>
                </div>
                <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
              </div>
            </button>
          ))
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl p-0 overflow-hidden" dir="rtl">
          <DialogHeader className="shrink-0 px-4 pt-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            <DialogTitle className="font-black text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              تقرير الموظف {selectedEmployee?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3">
            {reportLoading ? (
              <div className="min-h-[200px] flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              </div>
            ) : report ? (
              <div className="space-y-4">
                <div className="text-sm space-y-1">
                  <p className="font-black">{report.employee.name}</p>
                  <p className="text-slate-500 text-xs">
                    {report.from} — {report.to}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { label: "صافي المبيعات", value: fmtMoney(report.summary.net_sales), color: "text-blue-600" },
                    { label: "عدد الفواتير", value: String(report.summary.invoice_count), color: "" },
                    { label: "ملغاة", value: String(report.summary.void_count), color: "text-red-500" },
                    { label: "إجمالي المبيعات", value: fmtMoney(report.summary.total_sales), color: "" },
                    { label: "المرتجعات", value: fmtMoney(report.summary.total_refunds), color: "text-red-500" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                      <p className="text-[10px] font-bold text-slate-400">{item.label}</p>
                      <p className={`text-sm font-black ${item.color}`}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-xs font-black text-slate-500 mb-2">فواتير الموظف ({report.invoices.length})</h4>
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead className="bg-slate-100 dark:bg-slate-800">
                        <tr>
                          {["الفاتورة", "التاريخ", "الإجمالي", "مرتجع", "الدفع"].map((h) => (
                            <th key={h} className="px-3 py-2 text-right text-xs font-black text-slate-600">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {report.invoices.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-3 py-6 text-center text-slate-400 text-xs">لا توجد فواتير</td>
                          </tr>
                        ) : (
                          report.invoices.map((inv, i) => (
                            <tr key={inv.id} className={i % 2 ? "bg-slate-50/80 dark:bg-slate-900/60" : ""}>
                              <td className="px-3 py-2 font-bold">{inv.invoice_number ?? `#${inv.id}`}</td>
                              <td className="px-3 py-2 text-xs">{inv.date} {inv.time ?? ""}</td>
                              <td className="px-3 py-2 font-black text-blue-600">{fmtMoney(inv.total)}</td>
                              <td className="px-3 py-2 text-red-500">{fmtMoney(inv.refund_amount)}</td>
                              <td className="px-3 py-2">{paymentLabels[inv.payment_method ?? ""] ?? inv.payment_method ?? "—"}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {report && (
            <div className="shrink-0 px-4 py-3 border-t border-slate-100 dark:border-slate-800">
              <Button
                className="w-full font-black rounded-xl gap-2"
                onClick={() => printEmployeeReport(report)}
              >
                <Printer className="w-4 h-4" />
                طباعة التقرير
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeeSalesReport;
