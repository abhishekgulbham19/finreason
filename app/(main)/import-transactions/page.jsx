"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { AlertCircle, CheckCircle, Upload } from "lucide-react";

export default function ImportTransactionsPage() {
  const [step, setStep] = useState(1); // 1: format, 2: upload, 3: preview, 4: manage, 5: result
  const [format, setFormat] = useState("csv"); // csv, googleplay, phonepe, paytm
  const [file, setFile] = useState(null);
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingRow, setEditingRow] = useState(null);
  const [result, setResult] = useState(null);

  const formatDescriptions = {
    csv: "Standard CSV with columns: amount, date, description, category",
    googleplay: "Google Play transaction history export (email or CSV)",
    phonepe: "PhonePe transaction export (CSV or downloaded format)",
    paytm: "PayTM transaction export (CSV or PDF export)",
  };

  // Parse different file formats
  // Utility to safely parse dates
  function normalizeDate(value) {
    const d = new Date(value);
    if (isNaN(d.getTime())) return new Date().toISOString().split("T")[0];
    return d.toISOString().split("T")[0];
  }

  // Google Pay exports (common headers: Transaction Date, Description, Amount, Type/Status)
  function parseGooglePlay(lines) {
    // Strip header row if present
    const data = lines[0]?.toLowerCase().includes("transaction") ? lines.slice(1) : lines;
    return data
      .map((line) => {
        const cells = line.split(",").map((c) => c.replace(/^\"|\"$/g, "").trim());
        if (cells.length < 3) return null;
        // Flexible: try to map columns
        const [col0, col1, col2, col3] = cells;
        const date = normalizeDate(col0);
        const amount = parseFloat((col2 || col3 || "").replace(/[^\d.-]/g, ""));
        const status = (col3 || col2 || "").toLowerCase();
        if (status.includes("refund") || status.includes("pending")) return null;
        return {
          amount: isNaN(amount) ? 0 : amount,
          date,
          description: `${col1 || "Google Pay"}${col1 ? " - " : ""}Google Pay`,
          counterparty: col1 || "Google Pay",
          category: "digital-payment",
          type: "EXPENSE",
          raw: line,
        };
      })
      .filter((r) => r && r.amount > 0);
  }

  // PhonePe CSV/PDF-extracted text (Date,TxnId,Merchant,Amount,Status,Type)
  function parsePhonePe(lines) {
    const data = lines[0]?.toLowerCase().includes("transaction id") ? lines.slice(1) : lines;
    return data
      .map((line) => {
        const cells = line.split(",").map((c) => c.replace(/^\"|\"$/g, "").trim());
        if (cells.length < 5) return null;
        const [dateStr, txnId, merchant, amountStr, status, typeStr] = cells;
        if (String(status).toLowerCase() !== "success") return null;
        const amount = parseFloat(amountStr.replace(/[^\d.-]/g, ""));
        const type = String(typeStr || "").toLowerCase().includes("credit") ? "INCOME" : "EXPENSE";
        return {
          amount: isNaN(amount) ? 0 : amount,
          date: normalizeDate(dateStr),
          description: merchant || txnId || "PhonePe Transaction",
          counterparty: merchant || txnId || null,
          category: "digital-payment",
          type,
          raw: line,
        };
      })
      .filter((r) => r && r.amount > 0);
  }

  // Paytm CSV/PDF (Date,Merchant,Amount,Status,Type,RefId)
  function parsePayTM(lines) {
    const data = lines[0]?.toLowerCase().includes("merchant") ? lines.slice(1) : lines;
    return data
      .map((line) => {
        const cells = line.split(",").map((c) => c.replace(/^\"|\"$/g, "").trim());
        if (cells.length < 4) return null;
        const [dateStr, merchant, amountStr, status, typeStr] = cells;
        if (String(status).toLowerCase() !== "success") return null;
        const amount = parseFloat(amountStr.replace(/[^\d.-]/g, ""));
        const type = String(typeStr || "").toLowerCase().includes("credit") ? "INCOME" : "EXPENSE";
        return {
          amount: isNaN(amount) ? 0 : amount,
          date: normalizeDate(dateStr),
          description: merchant || "Paytm Transaction",
          counterparty: merchant || null,
          category: "digital-payment",
          type,
          raw: line,
        };
      })
      .filter((r) => r && r.amount > 0);
  }

  function parseCSV(items) {
    return items
      .map((line) => {
        const parts = line.split(",").map((p) => p.trim());
        if (parts.length < 3) return null;

        return {
          amount: parseFloat(parts[0].replace(/[^\d.]/g, "")) || 0,
          date: new Date(parts[1]).toISOString().split("T")[0] || new Date().toISOString().split("T")[0],
          description: parts[2] || "Transaction",
          category: parts[3]?.toLowerCase() || "other-expense",
          type: parts[4]?.toUpperCase() || "EXPENSE",
          raw: line,
        };
      })
      .filter((r) => r.amount > 0);
  }

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      let parsed = [];

      switch (format) {
        case "googleplay":
          parsed = parseGooglePlay(lines);
          break;
        case "phonepe":
          parsed = parsePhonePe(lines);
          break;
        case "paytm":
          parsed = parsePayTM(lines);
          break;
        case "csv":
        default:
          parsed = parseCSV(lines);
      }

      if (parsed.length === 0) {
        setError("No valid transactions found in file");
        setLoading(false);
        return;
      }

      setRows(parsed);
      setSelected(new Set(parsed.map((_, i) => i)));
      setFile(file.name);
      setStep(3); // Go to preview
    } catch (err) {
      setError(`Failed to parse file: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  function toggleRow(i) {
    const s = new Set(selected);
    if (s.has(i)) s.delete(i);
    else s.add(i);
    setSelected(s);
  }

  function updateRow(i, field, value) {
    const updated = [...rows];
    updated[i] = { ...updated[i], [field]: value };
    setRows(updated);
  }

  async function importTransactions() {
    const toImport = Array.from(selected)
      .map((i) => rows[i])
      .filter(Boolean);

    if (toImport.length === 0) {
      setError("No transactions selected");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/transactions/bulk-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactions: toImport }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Import failed");

      const successful = data.results?.filter((r) => r.success).length || 0;
      setResult({
        success: true,
        total: toImport.length,
        successful,
        message: `Successfully imported ${successful} of ${toImport.length} transactions`,
      });
      setStep(5);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Import Transactions</h1>

      {/* Step 1: Format Selection */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Import Format</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(formatDescriptions).map(([key, desc]) => (
              <button
                key={key}
                onClick={() => {
                  setFormat(key);
                  setStep(2);
                }}
                className={`w-full p-4 border-2 rounded-lg text-left transition ${
                  format === key
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <div className="font-semibold capitalize">{key.replace(/([a-z])([A-Z])/g, "$1 $2")}</div>
                <div className="text-sm text-gray-600">{desc}</div>
              </button>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Step 2: Upload File */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Upload {format.toUpperCase()} File</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <Upload className="mx-auto mb-2" size={32} />
              <p className="mb-2">Drag and drop your file or click to select</p>
              <Input
                type="file"
                accept=".csv,.xlsx,.xls,.pdf"
                onChange={handleFileUpload}
                disabled={loading}
                className="text-sm"
              />
            </div>

            {error && (
              <div className="flex gap-2 p-3 bg-red-50 border border-red-200 rounded text-red-700">
                <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                <div>{error}</div>
              </div>
            )}

            {loading && <div className="text-center text-gray-600">Processing file...</div>}

            <div className="flex gap-2">
              <Button onClick={() => setStep(1)} variant="outline">
                Back
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Preview */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Preview Transactions ({rows.length} found)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="flex gap-2 p-3 bg-red-50 border border-red-200 rounded text-red-700">
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">✓</th>
                    <th className="p-2 text-left">Date</th>
                    <th className="p-2 text-left">Description</th>
                    <th className="p-2 text-left">Counterparty</th>
                    <th className="p-2 text-left">Category</th>
                    <th className="p-2 text-right">Amount</th>
                    <th className="p-2 text-left">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-t cursor-pointer hover:bg-gray-50 ${
                        selected.has(i) ? "bg-blue-50" : ""
                      }`}
                      onClick={() => {
                        toggleRow(i);
                        setEditingRow(null);
                      }}
                    >
                      <td className="p-2">
                        <input
                          type="checkbox"
                          checked={selected.has(i)}
                          onChange={() => toggleRow(i)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="date"
                          value={row.date}
                          onChange={(e) => updateRow(i, "date", e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={row.description}
                          onChange={(e) => updateRow(i, "description", e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={row.counterparty || ""}
                          onChange={(e) => updateRow(i, "counterparty", e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm"
                          placeholder="To/From"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={row.category}
                          onChange={(e) => updateRow(i, "category", e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm"
                        />
                      </td>
                      <td className="p-2 text-right font-semibold">${row.amount.toFixed(2)}</td>
                      <td className="p-2 text-sm">{row.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex gap-2 justify-between">
              <div>
                <Button onClick={() => setStep(2)} variant="outline">
                  Back
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelected(new Set())}
                >
                  Clear All
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelected(new Set(rows.map((_, i) => i)))}
                >
                  Select All
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  disabled={selected.size === 0}
                >
                  Next: Review ({selected.size} selected)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Manage Before Import */}
      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Review Before Import</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 p-4 rounded border border-blue-200">
              <p className="text-sm text-blue-900">
                ℹ️ Review your transactions below. You can still edit individual fields or go back to uncheck items.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Date</th>
                    <th className="p-2 text-left">Description</th>
                    <th className="p-2 text-left">Counterparty</th>
                    <th className="p-2 text-left">Category</th>
                    <th className="p-2 text-right">Amount</th>
                    <th className="p-2 text-left">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from(selected)
                    .map((i) => rows[i])
                    .map((row, idx) => (
                      <tr key={idx} className="border-t">
                        <td className="p-2">{row.date}</td>
                        <td className="p-2 font-semibold">{row.description}</td>
                        <td className="p-2">{row.counterparty || "—"}</td>
                        <td className="p-2">
                          <span className="inline-block px-2 py-1 bg-gray-100 rounded text-xs">
                            {row.category}
                          </span>
                        </td>
                        <td className="p-2 text-right font-bold text-green-700">
                          ${row.amount.toFixed(2)}
                        </td>
                        <td className="p-2">{row.type}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 p-3 rounded">
              <p className="text-sm font-semibold">
                Total: ${Array.from(selected)
                  .map((i) => rows[i].amount)
                  .reduce((a, b) => a + b, 0)
                  .toFixed(2)}
              </p>
            </div>

            <div className="flex gap-2 justify-between">
              <Button onClick={() => setStep(3)} variant="outline">
                Back to Edit
              </Button>
              <Button onClick={importTransactions} disabled={loading}>
                {loading ? "Importing..." : "Import All"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Result */}
      {step === 5 && result && (
        <Card>
          <CardHeader className="bg-green-50 border-b border-green-200">
            <CardTitle className="text-green-900 flex items-center gap-2">
              <CheckCircle size={24} /> Import Complete
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="bg-green-50 p-4 rounded border border-green-200">
              <p className="text-green-900 font-semibold">{result.message}</p>
              <p className="text-sm text-green-700 mt-2">
                Your transactions have been added to the system and will be used for predictions and anomaly detection.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded">
                <div className="text-2xl font-bold text-blue-900">{result.successful}</div>
                <div className="text-sm text-blue-700">Successfully imported</div>
              </div>
              <div className="p-4 bg-orange-50 rounded">
                <div className="text-2xl font-bold text-orange-900">{result.total - result.successful}</div>
                <div className="text-sm text-orange-700">Failed/Skipped</div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => window.location.href = "/dashboard"}>
                Go to Dashboard
              </Button>
              <Button onClick={() => window.location.href = "/insights"} variant="outline">
                View Insights & Predictions
              </Button>
              <Button
                onClick={() => {
                  setStep(1);
                  setRows([]);
                  setSelected(new Set());
                  setFile(null);
                }}
                variant="outline"
              >
                Import Another File
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
