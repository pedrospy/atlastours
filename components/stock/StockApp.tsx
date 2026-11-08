"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Plus, Search, Trash2 } from "lucide-react";

type GarmentType = "takchita" | "kaftan";
type PayMethod = "especes" | "virement" | "carte";
type PayStatus = "paye" | "acompte" | "impaye";

type Garment = {
  id: string;
  name: string;
  type: GarmentType;
  size: string;
  color: string;
  quantity: number;
  minQuantity: number;
  rentalPrice: number;
  salePrice: number;
};

type Movement = {
  id: string;
  garmentId: string;
  garmentName: string;
  type: "in" | "out";
  quantity: number;
  date: string;
  note: string;
};

type Payment = {
  id: string;
  clientName: string;
  garmentId: string;
  garmentName: string;
  amount: number;
  due: number;
  method: PayMethod;
  status: PayStatus;
  date: string;
};

const STORAGE_KEY = "takchita-kaftan-v1";

const seedGarments: Garment[] = [
  {
    id: "g1",
    name: "Takchita Fassi rouge brodée",
    type: "takchita",
    size: "M",
    color: "Rouge",
    quantity: 2,
    minQuantity: 1,
    rentalPrice: 800,
    salePrice: 4500,
  },
  {
    id: "g2",
    name: "Takchita bleu roi perlée",
    type: "takchita",
    size: "S",
    color: "Bleu",
    quantity: 1,
    minQuantity: 1,
    rentalPrice: 1200,
    salePrice: 6800,
  },
  {
    id: "g3",
    name: "Takchita blanche mariage",
    type: "takchita",
    size: "L",
    color: "Blanc",
    quantity: 1,
    minQuantity: 2,
    rentalPrice: 1500,
    salePrice: 8900,
  },
  {
    id: "g4",
    name: "Caftan velours bordeaux",
    type: "kaftan",
    size: "M",
    color: "Bordeaux",
    quantity: 3,
    minQuantity: 1,
    rentalPrice: 600,
    salePrice: 3200,
  },
  {
    id: "g5",
    name: "Caftan soie émeraude",
    type: "kaftan",
    size: "L",
    color: "Vert",
    quantity: 1,
    minQuantity: 1,
    rentalPrice: 900,
    salePrice: 5100,
  },
  {
    id: "g6",
    name: "Caftan noir sfifa dorée",
    type: "kaftan",
    size: "XL",
    color: "Noir",
    quantity: 0,
    minQuantity: 1,
    rentalPrice: 700,
    salePrice: 3900,
  },
];

const seedPayments: Payment[] = [
  {
    id: "pay1",
    clientName: "Fatima Zahra El Amrani",
    garmentId: "g1",
    garmentName: "Takchita Fassi rouge brodée",
    amount: 800,
    due: 800,
    method: "especes",
    status: "paye",
    date: "2026-10-08",
  },
  {
    id: "pay2",
    clientName: "Amina Bennani",
    garmentId: "g5",
    garmentName: "Caftan soie émeraude",
    amount: 2000,
    due: 5100,
    method: "virement",
    status: "acompte",
    date: "2026-10-11",
  },
  {
    id: "pay3",
    clientName: "Khadija Tazi",
    garmentId: "g2",
    garmentName: "Takchita bleu roi perlée",
    amount: 0,
    due: 1200,
    method: "carte",
    status: "impaye",
    date: "2026-10-13",
  },
];

const emptyGarment = {
  name: "",
  type: "takchita" as GarmentType,
  size: "M",
  color: "",
  quantity: "1",
  minQuantity: "1",
  rentalPrice: "800",
  salePrice: "4000",
};

const emptyPayment = {
  clientName: "",
  garmentId: "g1",
  amount: "",
  due: "",
  method: "especes" as PayMethod,
  status: "paye" as PayStatus,
  date: new Date().toISOString().slice(0, 10),
};

const methodLabel: Record<PayMethod, string> = {
  especes: "Espèces",
  virement: "Virement",
  carte: "Carte",
};

const statusLabel: Record<PayStatus, string> = {
  paye: "Payé",
  acompte: "Acompte",
  impaye: "Impayé",
};

function money(value: number) {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  }).format(value);
}

function received(payment: Payment) {
  return payment.status === "impaye" ? 0 : payment.amount;
}

function remaining(payment: Payment) {
  if (payment.status === "paye") return 0;
  if (payment.status === "impaye") return payment.due || payment.amount;
  return Math.max(0, (payment.due || payment.amount) - payment.amount);
}

export function StockApp() {
  const [garments, setGarments] = useState<Garment[]>(seedGarments);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [payments, setPayments] = useState<Payment[]>(seedPayments);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("Tous");
  const [onlyLow, setOnlyLow] = useState(false);
  const [garmentForm, setGarmentForm] = useState(emptyGarment);
  const [paymentForm, setPaymentForm] = useState(emptyPayment);
  const [adjust, setAdjust] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as {
          garments: Garment[];
          movements: Movement[];
          payments: Payment[];
        };
        if (parsed.garments?.length) setGarments(parsed.garments);
        if (parsed.movements) setMovements(parsed.movements);
        if (parsed.payments) setPayments(parsed.payments);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ garments, movements, payments })
    );
  }, [garments, movements, payments, ready]);

  const filtered = garments.filter((item) => {
    const text = `${item.name} ${item.color} ${item.size}`.toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    const matchesType = typeFilter === "Tous" || item.type === typeFilter;
    const matchesLow = !onlyLow || item.quantity <= item.minQuantity;
    return matchesQuery && matchesType && matchesLow;
  });

  const lowCount = garments.filter((item) => item.quantity <= item.minQuantity).length;
  const collected = payments.reduce((total, item) => total + received(item), 0);
  const outstanding = payments.reduce((total, item) => total + remaining(item), 0);

  const garmentOptions = useMemo(
    () => garments.map((item) => ({ id: item.id, name: item.name })),
    [garments]
  );

  function addGarment(event: React.FormEvent) {
    event.preventDefault();
    if (!garmentForm.name.trim()) return;
    setGarments((current) => [
      {
        id: crypto.randomUUID(),
        name: garmentForm.name.trim(),
        type: garmentForm.type,
        size: garmentForm.size,
        color: garmentForm.color.trim() || "—",
        quantity: Math.max(0, Number(garmentForm.quantity) || 0),
        minQuantity: Math.max(0, Number(garmentForm.minQuantity) || 0),
        rentalPrice: Math.max(0, Number(garmentForm.rentalPrice) || 0),
        salePrice: Math.max(0, Number(garmentForm.salePrice) || 0),
      },
      ...current,
    ]);
    setGarmentForm(emptyGarment);
  }

  function moveStock(garment: Garment, type: "in" | "out") {
    const amount = Math.max(1, Number(adjust[garment.id]) || 1);
    if (type === "out" && amount > garment.quantity) return;
    setGarments((current) =>
      current.map((item) =>
        item.id === garment.id
          ? {
              ...item,
              quantity: type === "in" ? item.quantity + amount : item.quantity - amount,
            }
          : item
      )
    );
    setMovements((current) => [
      {
        id: crypto.randomUUID(),
        garmentId: garment.id,
        garmentName: garment.name,
        type,
        quantity: amount,
        date: new Date().toISOString(),
        note: type === "in" ? "Entrée en stock" : "Sortie / location",
      },
      ...current,
    ]);
  }

  function removeGarment(id: string) {
    setGarments((current) => current.filter((item) => item.id !== id));
  }

  function addPayment(event: React.FormEvent) {
    event.preventDefault();
    const garment = garments.find((item) => item.id === paymentForm.garmentId);
    if (!paymentForm.clientName.trim() || !garment) return;
    const amount = Math.max(0, Number(paymentForm.amount) || 0);
    const due = Math.max(amount, Number(paymentForm.due) || amount);
    setPayments((current) => [
      {
        id: crypto.randomUUID(),
        clientName: paymentForm.clientName.trim(),
        garmentId: garment.id,
        garmentName: garment.name,
        amount: paymentForm.status === "impaye" ? 0 : amount,
        due: paymentForm.status === "paye" ? amount : due,
        method: paymentForm.method,
        status: paymentForm.status,
        date: paymentForm.date,
      },
      ...current,
    ]);
    setPaymentForm({ ...emptyPayment, garmentId: garment.id });
  }

  function removePayment(id: string) {
    setPayments((current) => current.filter((item) => item.id !== id));
  }

  return (
    <main className="min-h-screen bg-sand-50 text-midnight">
      <header className="border-b border-sand-200 bg-burgundy-dark text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-light">
              Takchita · Caftan
            </p>
            <h1 className="font-display text-3xl font-bold">Stock et paiements</h1>
          </div>
          <a href="/fr" className="text-sm text-sand-100 hover:text-gold-light">
            Retour au site
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="border border-sand-200 bg-white p-5 shadow-card">
            <p className="text-sm text-midnight/60">Modèles</p>
            <p className="mt-2 font-display text-4xl font-bold">{garments.length}</p>
          </article>
          <article className="border border-gold/40 bg-white p-5 shadow-card">
            <p className="flex items-center gap-2 text-sm text-terracotta">
              <AlertTriangle className="h-4 w-4" />
              Stock bas
            </p>
            <p className="mt-2 font-display text-4xl font-bold">{lowCount}</p>
          </article>
          <article className="border border-sand-200 bg-white p-5 shadow-card">
            <p className="text-sm text-midnight/60">Encaissé</p>
            <p className="mt-2 font-display text-3xl font-bold text-oasis">{money(collected)}</p>
          </article>
          <article className="border border-sand-200 bg-white p-5 shadow-card">
            <p className="text-sm text-midnight/60">Reste à payer</p>
            <p className="mt-2 font-display text-3xl font-bold text-terracotta">
              {money(outstanding)}
            </p>
          </article>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-3xl font-bold">Stock takchita et caftan</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-[300px_1fr]">
            <form
              onSubmit={addGarment}
              className="h-fit border border-sand-200 bg-white p-5 shadow-card"
            >
              <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                <Plus className="h-5 w-5 text-gold-dark" />
                Nouveau modèle
              </h3>
              <div className="mt-4 space-y-3">
                <input
                  required
                  value={garmentForm.name}
                  onChange={(event) =>
                    setGarmentForm({ ...garmentForm, name: event.target.value })
                  }
                  placeholder="Nom du modèle"
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <select
                  value={garmentForm.type}
                  onChange={(event) =>
                    setGarmentForm({
                      ...garmentForm,
                      type: event.target.value as GarmentType,
                    })
                  }
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                >
                  <option value="takchita">Takchita</option>
                  <option value="kaftan">Caftan</option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={garmentForm.size}
                    onChange={(event) =>
                      setGarmentForm({ ...garmentForm, size: event.target.value })
                    }
                    className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                  >
                    {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                      <option key={size}>{size}</option>
                    ))}
                  </select>
                  <input
                    value={garmentForm.color}
                    onChange={(event) =>
                      setGarmentForm({ ...garmentForm, color: event.target.value })
                    }
                    placeholder="Couleur"
                    className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    min="0"
                    value={garmentForm.quantity}
                    onChange={(event) =>
                      setGarmentForm({ ...garmentForm, quantity: event.target.value })
                    }
                    placeholder="Quantité"
                    className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                  />
                  <input
                    type="number"
                    min="0"
                    value={garmentForm.minQuantity}
                    onChange={(event) =>
                      setGarmentForm({ ...garmentForm, minQuantity: event.target.value })
                    }
                    placeholder="Seuil"
                    className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                  />
                </div>
                <input
                  type="number"
                  min="0"
                  value={garmentForm.rentalPrice}
                  onChange={(event) =>
                    setGarmentForm({ ...garmentForm, rentalPrice: event.target.value })
                  }
                  placeholder="Prix location MAD"
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <input
                  type="number"
                  min="0"
                  value={garmentForm.salePrice}
                  onChange={(event) =>
                    setGarmentForm({ ...garmentForm, salePrice: event.target.value })
                  }
                  placeholder="Prix vente MAD"
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <button type="submit" className="btn-primary w-full px-4 py-3 text-sm">
                  Ajouter au stock
                </button>
              </div>
            </form>

            <div className="border border-sand-200 bg-white shadow-card">
              <div className="flex flex-col gap-3 border-b border-sand-200 p-4 sm:flex-row sm:items-center">
                <label className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-midnight/40" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Rechercher un modèle"
                    className="w-full border border-sand-200 py-2 pl-9 pr-3 outline-none focus:border-gold"
                  />
                </label>
                <select
                  value={typeFilter}
                  onChange={(event) => setTypeFilter(event.target.value)}
                  className="border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                >
                  <option value="Tous">Tous</option>
                  <option value="takchita">Takchita</option>
                  <option value="kaftan">Caftan</option>
                </select>
                <button
                  type="button"
                  onClick={() => setOnlyLow((value) => !value)}
                  className={`border px-3 py-2 text-sm ${
                    onlyLow ? "border-terracotta bg-terracotta text-white" : "border-sand-200"
                  }`}
                >
                  Alertes
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <thead className="bg-sand-100 text-midnight/70">
                    <tr>
                      <th className="px-4 py-3 font-medium">Modèle</th>
                      <th className="px-4 py-3 font-medium">Taille</th>
                      <th className="px-4 py-3 font-medium">Stock</th>
                      <th className="px-4 py-3 font-medium">Location</th>
                      <th className="px-4 py-3 font-medium">Vente</th>
                      <th className="px-4 py-3 font-medium">Mouvement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => {
                      const low = item.quantity <= item.minQuantity;
                      return (
                        <tr key={item.id} className="border-t border-sand-200">
                          <td className="px-4 py-4">
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-xs capitalize text-midnight/50">
                              {item.type === "takchita" ? "Takchita" : "Caftan"} · {item.color}
                            </p>
                          </td>
                          <td className="px-4 py-4">{item.size}</td>
                          <td className="px-4 py-4">
                            <span className={low ? "font-semibold text-terracotta" : ""}>
                              {item.quantity}
                            </span>
                            {low && (
                              <p className="text-xs text-terracotta">
                                Sous le seuil ({item.minQuantity})
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4">{money(item.rentalPrice)}</td>
                          <td className="px-4 py-4">{money(item.salePrice)}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min="1"
                                value={adjust[item.id] ?? "1"}
                                onChange={(event) =>
                                  setAdjust({ ...adjust, [item.id]: event.target.value })
                                }
                                className="w-16 border border-sand-200 px-2 py-1"
                              />
                              <button
                                type="button"
                                onClick={() => moveStock(item, "in")}
                                className="border border-oasis px-2 py-1 text-oasis"
                              >
                                Entrée
                              </button>
                              <button
                                type="button"
                                onClick={() => moveStock(item, "out")}
                                className="border border-terracotta px-2 py-1 text-terracotta"
                              >
                                Sortie
                              </button>
                              <button
                                type="button"
                                onClick={() => removeGarment(item.id)}
                                aria-label={`Supprimer ${item.name}`}
                                className="p-1 text-midnight/40 hover:text-terracotta"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {movements[0] && (
                <p className="border-t border-sand-200 px-4 py-3 text-sm text-midnight/60">
                  Dernier mouvement : {movements[0].type === "in" ? "+" : "−"}
                  {movements[0].quantity} {movements[0].garmentName}
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-bold">Paiements</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-[300px_1fr]">
            <form
              onSubmit={addPayment}
              className="h-fit border border-sand-200 bg-white p-5 shadow-card"
            >
              <h3 className="font-display text-xl font-bold">Nouveau paiement</h3>
              <div className="mt-4 space-y-3">
                <input
                  required
                  value={paymentForm.clientName}
                  onChange={(event) =>
                    setPaymentForm({ ...paymentForm, clientName: event.target.value })
                  }
                  placeholder="Nom de la cliente"
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <select
                  value={paymentForm.garmentId}
                  onChange={(event) =>
                    setPaymentForm({ ...paymentForm, garmentId: event.target.value })
                  }
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                >
                  {garmentOptions.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="0"
                  required
                  value={paymentForm.amount}
                  onChange={(event) =>
                    setPaymentForm({ ...paymentForm, amount: event.target.value })
                  }
                  placeholder="Montant reçu MAD"
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <input
                  type="number"
                  min="0"
                  value={paymentForm.due}
                  onChange={(event) =>
                    setPaymentForm({ ...paymentForm, due: event.target.value })
                  }
                  placeholder="Montant dû (si acompte)"
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <select
                  value={paymentForm.method}
                  onChange={(event) =>
                    setPaymentForm({
                      ...paymentForm,
                      method: event.target.value as PayMethod,
                    })
                  }
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                >
                  <option value="especes">Espèces</option>
                  <option value="virement">Virement</option>
                  <option value="carte">Carte</option>
                </select>
                <select
                  value={paymentForm.status}
                  onChange={(event) =>
                    setPaymentForm({
                      ...paymentForm,
                      status: event.target.value as PayStatus,
                    })
                  }
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                >
                  <option value="paye">Payé</option>
                  <option value="acompte">Acompte</option>
                  <option value="impaye">Impayé</option>
                </select>
                <input
                  type="date"
                  value={paymentForm.date}
                  onChange={(event) =>
                    setPaymentForm({ ...paymentForm, date: event.target.value })
                  }
                  className="w-full border border-sand-200 px-3 py-2 outline-none focus:border-gold"
                />
                <button type="submit" className="btn-primary w-full px-4 py-3 text-sm">
                  Enregistrer le paiement
                </button>
              </div>
            </form>

            <div className="overflow-x-auto border border-sand-200 bg-white shadow-card">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-sand-100 text-midnight/70">
                  <tr>
                    <th className="px-4 py-3 font-medium">Cliente</th>
                    <th className="px-4 py-3 font-medium">Modèle</th>
                    <th className="px-4 py-3 font-medium">Montant</th>
                    <th className="px-4 py-3 font-medium">Mode</th>
                    <th className="px-4 py-3 font-medium">Statut</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium" />
                  </tr>
                </thead>
                <tbody>
                  {payments.map((item) => (
                    <tr key={item.id} className="border-t border-sand-200">
                      <td className="px-4 py-4 font-semibold">{item.clientName}</td>
                      <td className="px-4 py-4">{item.garmentName}</td>
                      <td className="px-4 py-4">
                        <p>{money(received(item))}</p>
                        {remaining(item) > 0 && (
                          <p className="text-xs text-terracotta">Reste {money(remaining(item))}</p>
                        )}
                      </td>
                      <td className="px-4 py-4">{methodLabel[item.method]}</td>
                      <td className="px-4 py-4">{statusLabel[item.status]}</td>
                      <td className="px-4 py-4">
                        {new Date(item.date).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => removePayment(item.id)}
                          aria-label={`Supprimer le paiement de ${item.clientName}`}
                          className="p-1 text-midnight/40 hover:text-terracotta"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
