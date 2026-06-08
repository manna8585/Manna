"use client";

import { useEffect, useMemo, useState } from "react";
import { Package, DollarSign, Clock, CheckCircle2, Search, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase";
import { formatMYR } from "@/data/products";

type Order = {
  id: string;
  created_at: string;
  customer_name: string;
  phone: string;
  address: string;
  note?: string;
  items: { name: string; qty: number; price: number; emoji?: string }[];
  total: number;
  payment_method: string;
  status: "pending" | "paid" | "shipped" | "completed";
};

// Demo data shown when Supabase isn't connected, so the dashboard is reviewable.
const demoOrders: Order[] = [
  { id: "MNA-1042", created_at: new Date().toISOString(), customer_name: "Aisyah R.", phone: "+60123456789", address: "12 Jln Mawar, KL", items: [{ name: "Signature Scoop", qty: 1, price: 39.9, emoji: "🍦" }], total: 39.9, payment_method: "whatsapp", status: "pending" },
  { id: "MNA-1041", created_at: new Date(Date.now() - 864e5).toISOString(), customer_name: "Mei Ling", phone: "+60198887777", address: "8 Lorong Indah, Penang", items: [{ name: "Deluxe Scoop", qty: 1, price: 69.9, emoji: "🧁" }, { name: "Mini Scoop", qty: 2, price: 19.9, emoji: "🍨" }], total: 117.7, payment_method: "stripe", status: "paid" },
  { id: "MNA-1040", created_at: new Date(Date.now() - 2 * 864e5).toISOString(), customer_name: "Nurul H.", phone: "+60134445555", address: "3 Taman Sutera, JB", items: [{ name: "Legendary Scoop", qty: 1, price: 129, emoji: "🍰" }], total: 129, payment_method: "toyyibpay", status: "shipped" },
  { id: "MNA-1039", created_at: new Date(Date.now() - 3 * 864e5).toISOString(), customer_name: "Farah A.", phone: "+60111223344", address: "21 Jln Cempaka, Ipoh", items: [{ name: "Signature Scoop", qty: 2, price: 39.9, emoji: "🍦" }], total: 79.8, payment_method: "whatsapp", status: "completed" },
];

const statusStyle: Record<Order["status"], string> = {
  pending: "bg-amber-100 text-amber-700",
  paid: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  completed: "bg-green-100 text-green-700",
};

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>(demoOrders);
  const [connected, setConnected] = useState(false);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | Order["status"]>("all");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (!error && data) {
      setOrders(data as Order[]);
      setConnected(true);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const setStatus = async (id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    const supabase = createClient();
    if (supabase) await supabase.from("orders").update({ status }).eq("id", id);
  };

  const stats = useMemo(() => {
    const revenue = orders.filter((o) => o.status !== "pending").reduce((s, o) => s + o.total, 0);
    return {
      total: orders.length,
      pending: orders.filter((o) => o.status === "pending").length,
      revenue,
      completed: orders.filter((o) => o.status === "completed").length,
    };
  }, [orders]);

  const filtered = orders.filter((o) => {
    const matchQ = !q || o.customer_name.toLowerCase().includes(q.toLowerCase()) || o.id.toLowerCase().includes(q.toLowerCase());
    const matchF = filter === "all" || o.status === filter;
    return matchQ && matchF;
  });

  const cards = [
    { icon: Package, label: "Total Orders", value: stats.total, color: "bg-petal text-rosegold" },
    { icon: Clock, label: "Pending", value: stats.pending, color: "bg-amber-100 text-amber-600" },
    { icon: DollarSign, label: "Revenue", value: formatMYR(stats.revenue), color: "bg-green-100 text-green-600" },
    { icon: CheckCircle2, label: "Completed", value: stats.completed, color: "bg-blue-100 text-blue-600" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Order <span className="rose-gold-text">Dashboard</span></h1>
          <p className="text-sm text-ink-soft">
            {connected ? "Live data from Supabase" : "Showing demo data — connect Supabase to go live"}
          </p>
        </div>
        <button onClick={load} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold shadow-soft transition-transform hover:scale-105">
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c, i) => (
          <div key={i} className="rounded-2xl bg-white p-5 shadow-soft">
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${c.color}`}>
              <c.icon className="h-5 w-5" />
            </span>
            <p className="mt-3 text-2xl font-bold">{c.value}</p>
            <p className="text-sm text-ink-soft">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or order ID…" className="w-full rounded-full border border-blush/50 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-rosegold" />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "paid", "shipped", "completed"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm font-bold capitalize transition ${filter === f ? "bg-rosegold text-white" : "bg-white text-ink-soft hover:bg-petal"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-soft">
        <div className="hidden grid-cols-12 gap-3 border-b border-blush/40 px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink-soft md:grid">
          <span className="col-span-2">Order</span>
          <span className="col-span-3">Customer</span>
          <span className="col-span-3">Items</span>
          <span className="col-span-1">Total</span>
          <span className="col-span-3">Status</span>
        </div>
        {filtered.length === 0 ? (
          <p className="px-5 py-10 text-center text-ink-soft">No orders found.</p>
        ) : (
          filtered.map((o) => (
            <div key={o.id} className="grid grid-cols-1 gap-3 border-b border-blush/20 px-5 py-4 last:border-0 md:grid-cols-12 md:items-center">
              <div className="md:col-span-2">
                <p className="font-bold">{o.id}</p>
                <p className="text-xs text-ink-soft">{new Date(o.created_at).toLocaleDateString("en-MY")}</p>
              </div>
              <div className="md:col-span-3">
                <p className="font-semibold">{o.customer_name}</p>
                <p className="text-xs text-ink-soft">{o.phone}</p>
              </div>
              <div className="text-sm md:col-span-3">
                {o.items.map((it, i) => (
                  <span key={i} className="mr-2 inline-block">{it.emoji} {it.name} ×{it.qty}</span>
                ))}
              </div>
              <p className="font-bold md:col-span-1">{formatMYR(o.total)}</p>
              <div className="md:col-span-3">
                <select
                  value={o.status}
                  onChange={(e) => setStatus(o.id, e.target.value as Order["status"])}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize outline-none ${statusStyle[o.status]}`}
                >
                  <option value="pending">pending</option>
                  <option value="paid">paid</option>
                  <option value="shipped">shipped</option>
                  <option value="completed">completed</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
      <p className="mt-4 text-center text-xs text-ink-soft">🔒 In production, protect this route with Supabase Auth (admin role).</p>
    </div>
  );
}
