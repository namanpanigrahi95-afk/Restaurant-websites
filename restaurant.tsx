import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Leaf, Clock, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { getItem, signatureIds } from "@/data/menu";
import { restaurant, formatINR } from "@/data/restaurant";
import { SmartImage } from "@/components/site/SmartImage";
import { DietBadge } from "@/components/site/DietBadge";
import { DishModal } from "@/components/site/DishModal";
import { Modal } from "@/components/site/Modal";
import { btnOutline, btnPrimary } from "@/components/site/Buttons";
import { seo } from "@/components/site/PageHero";

export const Route = createFileRoute("/")({
  head: () => seo("Kitchen Nation — Modern Indian & Global Kitchen, Andheri West", "Comforting Indian classics and global favourites in Andheri West, Mumbai. Reserve a table or order takeaway."),
  component: Home,
});

const gallery = [
  { src: "/images/interior.webp", caption: "Evening light across the dining room" },
  { src: "/images/table.webp", caption: "A table set for two, ready for a slow dinner" },
  { src: "/images/paneer-tikka.webp", caption: "Paneer tikka, fresh from the tandoor" },
  { src: "/images/butter-chicken.webp", caption: "Butter chicken in a smooth tomato and cashew gravy" },
  { src: "/images/paprika-pasta.webp", caption: "Paprika vegetable pasta, served in a bowl" },
  { src: "/images/dessert-drinks.webp", caption: "Desserts and alcohol-free coolers to finish" },
];
const occasions = [
  { t: "Date nights", d: "Soft lighting, unhurried courses, and a dessert worth sharing.", img: "/images/table.webp" },
  { t: "Family gatherings", d: "Generous mains, warm naan, and something on the menu for everyone.", img: "/images/hero.webp" },
  { t: "Celebrations with friends", d: "Starters for the table, coolers all round, and plenty of good conversation.", img: "/images/dessert-drinks.webp" },
];

function Home() {
  const [dish, setDish] = useState<string | null>(null);
  const [lb, setLb] = useState<number | null>(null);
  const move = (d: number) => setLb((i) => i === null ? i : (i + d + gallery.length) % gallery.length);
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:pt-16">
        <div>
          <p className="eyebrow">Modern Indian · Global Comfort · Mumbai</p>
          <h1 className="mt-5 text-[2.9rem] leading-[1] sm:text-7xl lg:text-[5.4rem]">Good food.<br /><em className="text-accent">Great company.</em><br />Beautiful evenings.</h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">Discover comforting Indian classics and global favourites, thoughtfully prepared and served in a space made for slowing down.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/reservations" className={btnPrimary}>Reserve a Table</Link><Link to="/menu" className={btnOutline}>Explore the Menu</Link></div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-4 w-4 text-gold" />{restaurant.hours.short} · Andheri West</p>
        </div>
        <div className="relative">
          <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-[2rem] border border-gold/60 lg:block" aria-hidden />
          <SmartImage eager src="/images/hero.webp" alt="A warmly lit table with butter chicken, dal, naan and brass bowls" className="relative aspect-[4/5] w-full rounded-[2rem] shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]" />
        </div>
      </section>

      <section aria-label="At a glance" className="border-y border-border bg-card/60">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-y-4 px-5 py-6 text-sm font-medium lg:grid-cols-4 lg:px-8">
          {[[UtensilsCrossed, "Modern Indian & global favourites"], [Leaf, "Vegetarian and non-vegetarian choices"], [ShoppingBag, "Dine in and takeaway"], [Clock, "Open every day"]].map(([I, t]) => { const Icon = I as typeof Leaf; return <li key={t as string} className="flex items-center gap-2.5"><Icon className="h-4 w-4 shrink-0 text-accent" />{t as string}</li>; })}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Signature dishes</p><h2 className="mt-3 text-5xl sm:text-6xl">Made to become your favourites.</h2></div><Link to="/menu" className={btnOutline}>Full Menu</Link></div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signatureIds.map((id) => { const it = getItem(id)!; return (
            <article key={id} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-hidden"><SmartImage src={it.image} alt={it.name} className="aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03]" /></div>
              <div className="flex flex-1 flex-col p-5">
                <DietBadge diet={it.diet} />
                <div className="mt-3 flex items-baseline justify-between gap-2"><h3 className="text-2xl">{it.name}</h3><span className="font-semibold text-accent">{formatINR(it.price)}</span></div>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{it.description}</p>
                <button onClick={() => setDish(id)} className={btnOutline + " mt-4"}>View Dish</button>
              </div>
            </article>); })}
        </div>
      </section>

      <section className="bg-secondary/60">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
          <div className="relative pb-16 pr-10">
            <SmartImage src="/images/interior.webp" alt="Warm dining room with green banquettes and terracotta walls" className="aspect-[4/3] w-full rounded-2xl" />
            <SmartImage src="/images/garlic-naan.webp" alt="Close-up of garlic naan with coriander" className="absolute bottom-0 right-0 aspect-square w-2/5 rounded-2xl border-4 border-background shadow-soft" />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-5xl sm:text-6xl">A little warmth in the middle of the city.</h2>
            <p className="mt-6 text-lg text-muted-foreground">Kitchen Nation brings together the comfort of familiar flavours and the excitement of something new. From tandoor favourites to creamy pastas and unhurried desserts, our menu is designed for shared tables, easy conversations, and another bite.</p>
            <Link to="/about" className={btnPrimary + " mt-8"}>Our Story</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <p className="eyebrow">Occasions</p><h2 className="mt-3 max-w-3xl text-5xl sm:text-6xl">Your everyday plans. Your special moments.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {occasions.map((o) => <article key={o.t}><SmartImage src={o.img} alt={o.t} className="aspect-[4/3] w-full rounded-2xl" /><h3 className="mt-5 text-3xl">{o.t}</h3><p className="mt-2 text-muted-foreground">{o.d}</p></article>)}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/50 bg-card p-8 md:flex-row md:items-center">
          <p className="font-serif text-2xl sm:text-3xl">Planning a gathering for more than eight guests? Let's make it feel special.</p>
          <Link to="/visit" hash="celebrations" className={btnPrimary + " shrink-0"}>Enquire About a Celebration</Link>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-24 bg-foreground py-20 text-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow !text-gold">Gallery</p><h2 className="mt-3 text-5xl sm:text-6xl">Moments from our tables.</h2>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {gallery.map((g, i) => (
              <button key={g.src} onClick={() => setLb(i)} className={`group relative overflow-hidden rounded-xl text-left ${i === 0 ? "md:row-span-2" : ""}`} aria-label={`Open image: ${g.caption}`}>
                <SmartImage src={g.src} alt={g.caption} className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${i === 0 ? "aspect-square md:aspect-auto" : "aspect-square"}`} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-3 pt-10 text-sm">{g.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 lg:px-8">
        <div><p className="eyebrow">Visit us</p><h2 className="mt-3 text-5xl">Find us in Lokhandwala.</h2></div>
        <div className="grid gap-6 sm:grid-cols-2">
          <address className="not-italic"><h3 className="font-sans text-sm font-bold uppercase tracking-wider">Address</h3><p className="mt-2 text-muted-foreground">{restaurant.address.lines.join(" ")}</p></address>
          <div><h3 className="font-sans text-sm font-bold uppercase tracking-wider">Hours</h3><p className="mt-2 text-muted-foreground">{restaurant.hours.days}<br />{restaurant.hours.open}–{restaurant.hours.close}<br />Last food orders {restaurant.hours.lastOrders}</p></div>
          <Link to="/visit" className={btnOutline + " sm:col-span-2 sm:justify-self-start"}>Plan Your Visit</Link>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="text-5xl sm:text-6xl">Your table is waiting.</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-primary-foreground/80">Make room for good food and a lovely evening.</p>
          <Link to="/reservations" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-background px-7 text-sm font-semibold text-primary hover:bg-background/90">Reserve a Table</Link>
        </div>
      </section>

      <DishModal id={dish} onClose={() => setDish(null)} />
      <Modal open={lb !== null} onClose={() => setLb(null)} label="Gallery image" className="w-[min(94vw,64rem)] bg-foreground">
        {lb !== null && <figure onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}>
          <SmartImage src={gallery[lb]!.src} alt={gallery[lb]!.caption} className="max-h-[75dvh] w-full" />
          <figcaption className="flex items-center justify-between gap-3 p-4 text-background">
            <button onClick={() => move(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center rounded-full border border-background/30"><ChevronLeft /></button>
            <span className="text-center text-sm">{gallery[lb]!.caption} <span className="opacity-60">({lb + 1}/{gallery.length})</span></span>
            <button onClick={() => move(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center rounded-full border border-background/30"><ChevronRight /></button>
          </figcaption>
        </figure>}
      </Modal>
    </>
  );
}
