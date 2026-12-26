import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Car,
  Plus,
  Check,
  Heart,
  Star,
  Minus,
  Settings2,
  CircleGauge,
  Zap,
  Disc,
  Wind,
  Layers,
  Lightbulb,
  Wrench,
  Thermometer,
  Sparkles,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  incompleteCompatibility,
  vehicleModels,
  engineOptions,
  chassisError,
  normalizeChassis,
} from "./vehicle-search";
import { decodeVin, sampleVins } from "./vin-decoder";
import { useDemo } from "./store";
import { dealerRating } from "./dealers";
import { MarketplaceImage } from "./media";
import { publicProduct, canOperate, activeUserId } from "./operations";
import { money, compatible, type Product, type Vehicle } from "./data";
export const categoryIcons = [
  Settings2,
  Disc,
  Wind,
  Zap,
  Layers,
  Thermometer,
  CircleGauge,
  Car,
  Wrench,
  Lightbulb,
];
export function Pick({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (s: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label}>
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem value={o} key={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function Heading({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function Section({
  title,
  to,
  children,
}: {
  title: string;
  to?: "/search" | "/sellers" | "/categories";
  children: ReactNode;
}) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>{title}</h2>
        {to && (
          <Link to={to} className="text-link">
            View all
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
export function SaveButton({ product: p }: { product: Product }) {
  const { state, setState } = useDemo();
  const saved = state.saved?.includes(p.id) ?? false;
  return (
    <button
      type="button"
      className={`heart ${saved ? "on" : ""}`}
      aria-label={saved ? `Remove ${p.name} from saved` : `Save ${p.name}`}
      aria-pressed={saved}
      onClick={() =>
        setState((s) => ({
          ...s,
          saved: s.saved?.includes(p.id)
            ? s.saved.filter((id) => id !== p.id)
            : [...(s.saved ?? []), p.id],
        }))
      }
    >
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
export function Rating({ seller }: { seller: string }) {
  const { state } = useDemo();
  const rating = dealerRating(state.dealers.find((d) => d.name === seller));
  if (!rating) return null;
  return (
    <span className="rating" title={`${seller} is rated ${rating} out of 5`}>
      <Star size={14} fill="currentColor" aria-hidden="true" />
      <span className="sr-only">Dealer rating </span>
      {rating}
    </span>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  const { state, setState } = useDemo();
  const fits = state.vehicle ? compatible(p, state.vehicle) : false;
  return (
    <article className="product-card">
      <div className="tile">
        <Link className="product-image" to="/product/$id" params={{ id: p.id }}>
          <MarketplaceImage src={p.image} alt={p.name} width={1024} height={1024} loading="lazy" />
        </Link>
        <SaveButton product={p} />
        {p.stock === 0 ? (
          <span className="flag">Out of stock</span>
        ) : fits ? (
          <span className="flag fits">
            <Check size={12} /> Fits
          </span>
        ) : p.condition !== "New" ? (
          <span className="flag">{p.condition}</span>
        ) : null}
        <button
          className="add-btn"
          disabled={
            state.role === "Delivery" ||
            p.stock === 0 ||
            !publicProduct(state, p) ||
            !canOperate(state)
          }
          aria-label={`Add ${p.name} to cart`}
          onClick={() => {
            if (state.role === "Delivery" || !canOperate(state) || !publicProduct(state, p)) return;
            setState((s) => ({
              ...s,
              cart: { ...s.cart, [p.id]: Math.min((s.cart[p.id] ?? 0) + 1, p.stock) },
            }));
            toast.success(`${p.name} added to cart`);
          }}
        >
          <Plus size={18} />
        </button>
      </div>
      <Link to="/product/$id" params={{ id: p.id }} className="product-info">
        <span className="product-category">{p.category}</span>
        <h3>{p.name}</h3>
        <p className="product-part">{p.part || "Part number not supplied"}</p>
        <p className="product-compatibility">
          {p.make || "Make not supplied"} {p.model} {p.from && p.to ? `· ${p.from}–${p.to}` : ""}
        </p>
        {incompleteCompatibility(p) && (
          <p className="compatibility-note">Confirm compatibility with the seller.</p>
        )}
        <p className={`product-stock ${p.stock === 0 ? "stock-empty" : ""}`}>
          {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
        </p>
        <div>
          <span className="price">{money(p.price)}</span>
          <Rating seller={p.seller} />
        </div>
        <p className="product-seller">
          {p.sellerId ? <UserRound size={12} /> : <ShieldCheck size={12} />}
          <span>{p.seller}</span>
        </p>
        <p className="product-type">{p.sellerType ?? "Verified Dealer"}</p>
      </Link>
    </article>
  );
}
export function Quantity({
  value,
  max,
  onChange,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="qty">
      <button
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={12} />
      </button>
      <span>{value}</span>
      <button
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={12} />
      </button>
    </div>
  );
}
export function VehicleDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, setState } = useDemo();
  const [vin, setVin] = useState(state.vehicle?.vin ?? "");
  const [make, setMake] = useState(state.vehicle?.make ?? "Toyota");
  const [model, setModel] = useState(state.vehicle?.model ?? "Hilux");
  const [year, setYear] = useState(String(state.vehicle?.year ?? 2020));
  const [engine, setEngine] = useState(state.vehicle?.engine ?? "2.8L Diesel");
  const [decoding, setDecoding] = useState(false);
  const [decodeNote, setDecodeNote] = useState("");
  const [decodeSource, setDecodeSource] = useState(state.vehicle?.detailsSource ?? "");
  const models = vehicleModels;

  async function runDecode(input: string) {
    const cleaned = normalizeChassis(input);
    setVin(cleaned);
    setDecodeNote("");
    const err = chassisError(cleaned);
    if (!cleaned || err) return;
    if (cleaned.length < 10) return;
    setDecoding(true);
    try {
      const result = await decodeVin(cleaned);
      if (result) {
        if (result.make) setMake(result.make);
        if (result.model) setModel(result.model);
        if (result.year) setYear(String(result.year));
        if (result.engine) setEngine(result.engine);
        setDecodeSource(result.source);
        const parts = [result.make, result.model, result.year || "", result.engine]
          .filter(Boolean)
          .join(" · ");
        setDecodeNote(`${result.source}: ${parts || "Decoded manufacturer details."}`);
      } else {
        setDecodeNote("No automatic match found. Please select your vehicle details below.");
      }
    } catch {
      setDecodeNote("Could not reach the VIN registry. Please complete vehicle details below.");
    } finally {
      setDecoding(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Find parts that fit your vehicle</DialogTitle>
          <DialogDescription>
            Enter a VIN / chassis number to decode automatically, or choose your vehicle below.
          </DialogDescription>
        </DialogHeader>
        <div className="stack">
          <label className="field">
            VIN / Chassis Number (optional)
            <div className="flex gap-2">
              <input
                placeholder="e.g. WDDGF4HB5DR278412"
                value={vin}
                onChange={(e) => {
                  const val = normalizeChassis(e.target.value);
                  setVin(val);
                  if (val.length === 17) void runDecode(val);
                }}
              />
              <button
                type="button"
                className="btn secondary whitespace-nowrap shrink-0"
                disabled={decoding || !vin || !!chassisError(vin)}
                onClick={() => void runDecode(vin)}
              >
                {decoding ? "Decoding…" : "Decode"}
              </button>
            </div>
          </label>
          {decodeNote && (
            <p className="vin-help" role="status">
              {decodeNote}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {sampleVins.map((s) => (
              <button
                key={s.vin}
                type="button"
                className="chip"
                onClick={() => void runDecode(s.vin)}
              >
                Try {s.label}
              </button>
            ))}
          </div>
          <div className="form-grid">
            <label className="field">
              Make
              <Pick
                label="Vehicle make"
                value={models[make] ? make : ""}
                options={Object.keys(models)}
                onChange={(v) => {
                  setMake(v);
                  setModel(models[v]?.[0] ?? "");
                  setDecodeSource("Manually entered");
                }}
              />
            </label>
            <label className="field">
              Model
              <input
                list="dialog-vehicle-models"
                placeholder="Select or type model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              />
              <datalist id="dialog-vehicle-models">
                {(models[make] ?? []).map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </label>
            <label className="field">
              Year
              <Pick
                label="Vehicle year"
                value={year}
                options={Array.from({ length: 48 }, (_, i) => String(2027 - i))}
                onChange={setYear}
              />
            </label>
            <label className="field">
              Engine
              <input
                list="dialog-vehicle-engines"
                placeholder="e.g. 2.0L Turbo Petrol"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
              />
              <datalist id="dialog-vehicle-engines">
                {engineOptions.map((eng) => (
                  <option key={eng} value={eng} />
                ))}
              </datalist>
            </label>
          </div>
        </div>
        <button
          className="btn"
          disabled={!make || !year}
          onClick={() => {
            const vehicle: Vehicle = {
              id: `vehicle-${activeUserId(state)}-${make}-${model}-${year}`,
              ownerId: activeUserId(state),
              make,
              model,
              year: Number(year),
              engine,
              ...(vin ? { vin } : {}),
              ...(decodeSource ? { detailsSource: decodeSource } : {}),
            };
            setState((s) => ({
              ...s,
              vehicle,
              vehicles: [
                ...s.vehicles.filter(
                  (v) =>
                    !(
                      v.ownerId === activeUserId(state) &&
                      v.make === make &&
                      v.model === model &&
                      v.year === Number(year)
                    ),
                ),
                vehicle,
              ],
            }));
            onClose();
            toast.success("Vehicle saved. Compatibility filtering is ready.");
          }}
        >
          Save vehicle
        </button>
      </DialogContent>
    </Dialog>
  );
}
export function Confirm({
  open,
  title,
  description,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="action-group">
          <button className="btn secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            Confirm action
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
