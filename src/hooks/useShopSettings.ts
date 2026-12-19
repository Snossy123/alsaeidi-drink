import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";

const CACHE_KEY = "pos-shop-settings";

export interface ShopSettings {
  show_sales_product_images: boolean;
}

const DEFAULT_SETTINGS: ShopSettings = {
  show_sales_product_images: true,
};

function readCachedSettings(): ShopSettings {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ShopSettings>;
    return {
      show_sales_product_images:
        typeof parsed.show_sales_product_images === "boolean"
          ? parsed.show_sales_product_images
          : DEFAULT_SETTINGS.show_sales_product_images,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function writeCachedSettings(settings: ShopSettings) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(settings));
}

export function useShopSettings() {
  const [settings, setSettings] = useState<ShopSettings>(readCachedSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const applySettings = useCallback((next: ShopSettings) => {
    setSettings(next);
    writeCachedSettings(next);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const data = await apiClient<{ status: string; settings: ShopSettings }>("/settings");
      if (data.status === "success" && data.settings) {
        applySettings({
          show_sales_product_images: Boolean(data.settings.show_sales_product_images),
        });
      }
    } catch {
      applySettings(readCachedSettings());
    } finally {
      setLoading(false);
    }
  }, [applySettings]);

  const updateShowSalesProductImages = useCallback(
    async (show: boolean) => {
      setSaving(true);
      try {
        const data = await apiClient<{ status: string; settings: ShopSettings }>("/settings", {
          method: "PATCH",
          body: JSON.stringify({ show_sales_product_images: show }),
        });
        if (data.status === "success" && data.settings) {
          applySettings({
            show_sales_product_images: Boolean(data.settings.show_sales_product_images),
          });
        }
        return true;
      } catch {
        return false;
      } finally {
        setSaving(false);
      }
    },
    [applySettings]
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    settings,
    loading,
    saving,
    refresh,
    updateShowSalesProductImages,
    showSalesProductImages: settings.show_sales_product_images,
  };
}
