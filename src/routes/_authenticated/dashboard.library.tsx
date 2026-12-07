import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, LibraryBig, Search } from "lucide-react";
import {
  Chip,
  EmptyState,
  PageIntro,
  Panel,
  SampleNotice,
  SectionTitle,
  usePurchase,
} from "@/components/dashboard/parts";
import { books, categoriesOf, type Book } from "@/data/catalog";
import { btn, field, formatNaira } from "@/lib/ui-kit";

type SearchParams = { q?: string; category?: string };

export const Route = createFileRoute("/_authenticated/dashboard/library")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    ...(typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {}),
    ...(typeof search["category"] === "string" && search["category"] ? { category: search["category"] } : {}),
  }),
  component: LibraryPage,
});

const categories = categoriesOf(books);

function BookCard({ book, onBuy }: { book: Book; onBuy: () => void }) {
  return (
    <article className="group flex flex-col">
      <div
        className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-xl border border-border p-4 shadow-card transition-transform duration-300 group-hover:-translate-y-1.5"
        style={{
          background: `linear-gradient(160deg, oklch(0.42 0.11 ${book.hue}), oklch(0.17 0.04 ${book.hue}))`,
          color: "oklch(0.98 0.005 250)",
        }}
      >
        <div className="absolute inset-y-0 left-0 w-2 bg-background/30" />
        <span className="pl-2 text-[0.65rem] font-semibold tracking-[0.18em] uppercase opacity-80">
          {book.category}
        </span>
        <p className="pl-2 font-display text-lg leading-tight font-extrabold sm:text-xl">{book.title}</p>
        <span className="pl-2 text-[0.65rem] font-semibold tracking-[0.18em] opacity-70">ESPRITACCESS</span>
      </div>
      <h4 className="mt-4 font-semibold text-foreground">{book.title}</h4>
      <p className="mt-1 mb-4 text-sm leading-relaxed text-muted-foreground">{book.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="font-display text-lg font-bold text-foreground">{formatNaira(book.price)}</span>
        <button type="button" onClick={onBuy} className={btn("outline", "sm")}>
          Purchase
        </button>
      </div>
    </article>
  );
}

function LibraryPage() {
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const purchase = usePurchase();

  const update = (next: SearchParams) => {
    void navigate({
      to: ".",
      replace: true,
      search: { ...(next.q ? { q: next.q } : {}), ...(next.category ? { category: next.category } : {}) },
    });
  };

  const term = q.trim().toLowerCase();
  const filtered = books.filter(
    (book) =>
      (!category || book.category === category) &&
      (!term || `${book.title} ${book.description}`.toLowerCase().includes(term)),
  );
  const browsing = !term && !category;
  const featured = browsing ? books.filter((book) => book.featured) : [];
  const rest = browsing ? books.filter((book) => !book.featured) : filtered;

  return (
    <div className="space-y-8">
      <PageIntro
        title="Digital Library"
        text="Discover practical ebooks, courses, templates and digital resources."
      />

      <Panel>
        <SectionTitle>My Library</SectionTitle>
        <EmptyState
          icon={LibraryBig}
          title="Your library is empty"
          text="Resources you purchase are kept here, ready to open or download."
        />
      </Panel>

      <section>
        <SampleNotice />
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            aria-label="Search the library"
            placeholder="Search books, courses and templates"
            value={q}
            onChange={(event) => update({ q: event.target.value, category })}
            className={`${field} h-12 pl-10`}
          />
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          <Chip active={!category} onClick={() => update({ q })}>
            All
          </Chip>
          {categories.map((name) => (
            <Chip key={name} active={category === name} onClick={() => update({ q, category: name })}>
              {name}
            </Chip>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <SectionTitle>Featured</SectionTitle>
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((book) => (
              <BookCard key={book.id} book={book} onBuy={() => purchase(book.title)} />
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionTitle>{browsing ? "More to explore" : "Results"}</SectionTitle>
        {rest.length === 0 ? (
          <EmptyState icon={BookOpen} title="Nothing found" text="Try another search or category." />
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {rest.map((book) => (
              <BookCard key={book.id} book={book} onBuy={() => purchase(book.title)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
