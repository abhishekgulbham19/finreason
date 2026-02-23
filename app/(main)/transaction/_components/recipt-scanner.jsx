"use client";

import { useRef, useEffect, useCallback } from "react";
import { Camera, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";
import { scanReceipt } from "@/actions/transaction";

export function ReceiptScanner({ onScanComplete }) {
  const fileInputRef = useRef(null);
  const scanCompletedRef = useRef(false);

  const {
    loading: scanReceiptLoading,
    fn: scanReceiptFn,
    data: scannedData,
  } = useFetch(scanReceipt);

  const handleReceiptScan = async (file) => {
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    scanCompletedRef.current = false;
    toast.loading("📸 Scanning receipt... (2-3 seconds)");
    console.log("🚀 [SCANNER] Starting scan, file:", file.name, "Size:", file.size);
    await scanReceiptFn(file);
  };

  const handleCompletion = useCallback(() => {
    if (!scannedData || scanReceiptLoading || scanCompletedRef.current) {
      return;
    }

    scanCompletedRef.current = true;
    
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📦 [SCANNER] Scan complete! Data received:");
    console.log("Full object:", scannedData);
    console.log("Keys:", Object.keys(scannedData || {}));
    console.log("Amount field:", {
      value: scannedData?.amount,
      type: typeof scannedData?.amount,
      isZero: scannedData?.amount === 0,
      isFalsy: !scannedData?.amount,
    });
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    
    console.log("📤 [SCANNER] Passing data to form...");
    onScanComplete(scannedData);
    
    if (scannedData?.amount && scannedData.amount > 0) {
      toast.success(`✅ Receipt scanned! Amount: $${(scannedData.amount).toFixed(2)}`);
    } else if (scannedData?.amount === 0) {
      toast.warning("⚠️ Receipt scanned but amount is 0. Please enter amount manually.");
    } else {
      toast.info("📋 Receipt scanned. Check the form for details.");
    }
  }, [scannedData, scanReceiptLoading, onScanComplete]);

  useEffect(() => {
    console.log(`👀 [SCANNER] Status - Loading: ${scanReceiptLoading}, Has data: ${!!scannedData}`);
    handleCompletion();
  }, [scannedData, scanReceiptLoading, handleCompletion]);

  return (
    <div className="flex items-center gap-4">
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        capture="environment"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleReceiptScan(file);
        }}
      />
      <Button
        type="button"
        variant="outline"
        className="w-full h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 animate-gradient hover:opacity-90 transition-opacity text-white hover:text-white"
        onClick={() => fileInputRef.current?.click()}
        disabled={scanReceiptLoading}
      >
        {scanReceiptLoading ? (
          <>
            <Loader2 className="mr-2 animate-spin" />
            <span>Scanning Receipt...</span>
          </>
        ) : (
          <>
            <Camera className="mr-2" />
            <span>Scan Receipt with AI</span>
          </>
        )}
      </Button>
    </div>
  );
}

