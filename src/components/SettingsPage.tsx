import { Image, Settings } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useShopSettings } from "@/hooks/useShopSettings";

const SettingsPage = () => {
  const { toast } = useToast();
  const { showSalesProductImages, loading, saving, updateShowSalesProductImages } = useShopSettings();

  const handleToggle = async (checked: boolean) => {
    const ok = await updateShowSalesProductImages(checked);
    if (!ok) {
      toast({
        title: "تعذر حفظ الإعداد",
        description: "تحقق من الاتصال ثم حاول مرة أخرى",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "تم حفظ الإعداد",
      description: checked
        ? "ستظهر صور المنتجات في صفحة البيع"
        : "ستظهر المنتجات في صفحة البيع بدون صور",
    });
  };

  return (
    <div className="p-4 md:p-6 space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Settings className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight">الإعدادات</h1>
          <p className="text-sm font-bold text-muted-foreground">إعدادات المحل تظهر على كل أجهزة الكاشير</p>
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-white/70 dark:bg-slate-950/40 p-5 md:p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="h-11 w-11 rounded-2xl bg-blue-600/10 flex items-center justify-center shrink-0">
              <Image className="w-5 h-5 text-blue-600" />
            </div>
            <div className="min-w-0 space-y-1">
              <Label htmlFor="show-sales-product-images" className="text-base font-black">
                إظهار صور المنتجات في صفحة البيع
              </Label>
              <p className="text-sm font-bold text-muted-foreground leading-relaxed">
                عند الإيقاف تظهر المنتجات بالاسم والسعر فقط، بدون حذف الصور المحفوظة.
              </p>
            </div>
          </div>
          <Switch
            id="show-sales-product-images"
            checked={showSalesProductImages}
            disabled={loading || saving}
            onCheckedChange={handleToggle}
            aria-label="إظهار صور المنتجات في صفحة البيع"
          />
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
