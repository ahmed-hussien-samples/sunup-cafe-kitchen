import React, { useState } from "react";
import { Check } from "lucide-react";
import { useLang, type L } from "./i18n";
import { cn } from "./lib/utils";
import { Button } from "./ui/button";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Input, Label, Select, Textarea } from "./ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export type Img = { src: string; alt: L };

export function Photo({ img, className, shape = "rect", priority }: { img: Img; className?: string; shape?: "rect" | "arch" | "circle" | "pill"; priority?: boolean }) {
  const { t } = useLang();
  const shapes = { rect: "rounded-lg", arch: "rounded-t-[999px] rounded-b-lg", circle: "rounded-full", pill: "rounded-[999px]" };
  return (
    <img
      src={img.src}
      alt={t(img.alt)}
      loading={priority ? "eager" : "lazy"}
      className={cn("h-full w-full bg-muted object-cover", shapes[shape], className)}
    />
  );
}

export function Gallery({ items, className }: { items: Img[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4", className)}>
      {items.map((img, i) => (
        <div key={i} className={cn("aspect-square overflow-hidden", i % 3 === 0 ? "sm:row-span-1" : "")}>
          <Photo img={img} className="transition-transform duration-300 hover:scale-105" />
        </div>
      ))}
    </div>
  );
}

export function Testimonials({ items }: { items: { quote: L; name: L; role: L }[] }) {
  const { t } = useLang();
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((x, i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <p className="text-lg leading-relaxed">&ldquo;{t(x.quote)}&rdquo;</p>
            <p className="mt-4 font-semibold">{t(x.name)}</p>
            <p className="text-sm text-muted-foreground">{t(x.role)}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function Faq({ items }: { items: { q: L; a: L }[] }) {
  const { t } = useLang();
  return (
    <Accordion type="single" collapsible className="mx-auto max-w-3xl">
      {items.map((x, i) => (
        <AccordionItem key={i} value={`i${i}`}>
          <AccordionTrigger>{t(x.q)}</AccordionTrigger>
          <AccordionContent>{t(x.a)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FeatureGrid({ items, cols = 3 }: { items: { icon: React.ReactNode; title: L; text: L }[]; cols?: 2 | 3 | 4 }) {
  const { t } = useLang();
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={cn("grid gap-4", c)}>
      {items.map((f, i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground">{f.icon}</div>
            <CardTitle>{t(f.title)}</CardTitle>
            <p className="mt-2 text-sm text-muted-foreground">{t(f.text)}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export type Field = { name: string; label: L; type?: "text" | "email" | "tel" | "date" | "time" | "number" | "select" | "textarea"; options?: L[]; half?: boolean; required?: boolean };

export function SampleForm({ fields, submit, className }: { fields: Field[]; submit: L; className?: string }) {
  const { t, u } = useLang();
  const [sent, setSent] = useState(false);
  return (
    <form
      className={cn("grid gap-4 sm:grid-cols-2", className)}
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
    >
      {fields.map((f) => (
        <div key={f.name} className={cn(!f.half && "sm:col-span-2")}>
          <Label htmlFor={f.name}>{t(f.label)}</Label>
          {f.type === "textarea" ? (
            <Textarea id={f.name} name={f.name} required={f.required} />
          ) : f.type === "select" ? (
            <Select id={f.name} name={f.name} required={f.required}>
              {f.options?.map((o, i) => <option key={i}>{t(o)}</option>)}
            </Select>
          ) : (
            <Input id={f.name} name={f.name} type={f.type || "text"} required={f.required} min={f.type === "number" ? 1 : undefined} />
          )}
        </div>
      ))}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto">{t(submit)}</Button>
        {sent && (
          <p role="status" className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary">
            <Check className="h-4 w-4" /> {u("sampleSent")}
          </p>
        )}
      </div>
    </form>
  );
}

export function Stat({ value, label }: { value: string; label: L }) {
  const { t } = useLang();
  return (
    <div>
      <div className="font-display text-4xl font-bold">{value}</div>
      <div className="mt-1 text-sm opacity-80">{t(label)}</div>
    </div>
  );
}
