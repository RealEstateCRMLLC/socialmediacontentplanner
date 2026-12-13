'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function FinancePage() {
  const [revenue, setRevenue] = useState(0);
  const [adSpend, setAdSpend] = useState(0);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [entries, setEntries] = useState<{ type: 'revenue' | 'expense'; amount: number; description: string }[]>([]);

  function addEntry(type: 'revenue' | 'expense') {
    const n = Number(amount);
    if (!amount || Number.isNaN(n) || n <= 0) return;
    if (type === 'revenue') setRevenue((r) => r + n);
    else setAdSpend((a) => a + n);
    setEntries((prev) => [...prev, { type, amount: n, description: description || 'Untitled' }]);
    setAmount('');
    setDescription('');
  }

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">Finance & Reports</h1>
        <p className="mt-2 text-gray-600">Track revenue, ad spend, and generate accounting exports.</p>
        <p className="mt-1 text-xs text-red-500 font-bold uppercase tracking-wider">Disclaimer: This tool provides estimates and is not legal tax advice. Consult an accountant.</p>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <strong>Demo mode.</strong> No accounting or ad platforms are connected yet. The figures below
        are manually entered in this session only — they are not pulled from any live source and reset
        on refresh. Connect a data source to see real numbers here.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
            <CardDescription>Manual entries this session</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-extrabold text-green-600">${revenue.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Ad Spend</CardTitle>
            <CardDescription>Manual entries this session</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-extrabold text-red-600">${adSpend.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Net Profit (Est.)</CardTitle>
            <CardDescription>Revenue minus Ad Spend</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-extrabold text-blue-600">${(revenue - adSpend).toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Export Accounting Reports</CardTitle>
            <CardDescription>Download CSV or Excel summaries for QuickBooks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full" onClick={() => alert('Not yet implemented — CSV export is on the roadmap.')}>Download CSV (Excel Compatible)</Button>
            <Button variant="outline" className="w-full" onClick={() => alert('Not yet implemented — Google Sheets sync is on the roadmap.')}>Sync to Google Sheets</Button>
            <Button variant="outline" className="w-full" onClick={() => alert('Not yet implemented — QuickBooks integration is on the roadmap.')}>Connect to QuickBooks</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Manual Entry</CardTitle>
            <CardDescription>Log off-platform revenue or expenses. Entries are session-only.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="number"
              placeholder="Amount ($)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <Input
              type="text"
              placeholder="Description / Category"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="flex gap-4">
              <Button
                onClick={() => addEntry('revenue')}
                disabled={!amount || Number.isNaN(Number(amount)) || Number(amount) <= 0}
                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50"
              >
                Add Revenue
              </Button>
              <Button
                onClick={() => addEntry('expense')}
                disabled={!amount || Number.isNaN(Number(amount)) || Number(amount) <= 0}
                className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50"
              >
                Add Expense
              </Button>
            </div>
            {entries.length > 0 && (
              <div className="text-xs text-gray-500 space-y-1">
                <p className="font-semibold text-gray-700">This session ({entries.length}):</p>
                {entries.map((e, i) => (
                  <p key={i}>
                    {e.type === 'revenue' ? '+' : '−'}${e.amount.toLocaleString()} — {e.description}
                  </p>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
