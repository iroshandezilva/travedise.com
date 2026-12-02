/**
 * The main menu: the desktop mega menu and the phone drill-down menu both read this.
 * Figma: desktop "Mega menu draft 2" (805:6991), phone "drill-down" (817:7252).
 *
 * Each section (Destinations, Tours, Services) has a list of items. Each item has a one-line
 * description, its links and, on desktop only, a photo. Lists come from the shared site data,
 * so a new tour, wedding style or vehicle shows up here without touching the menu.
 */
import { DEST, SERVICES, SOON, TOURS, TYPES } from "./site";
import { groupTypes, vehicles, weddingStyles } from "./content";
import { photo, type PhotoKey } from "./photos";

export type NavLink = { label: string; href: string; meta?: string };
export type NavItem = {
  id: string;
  name: string;
  href: string;
  line: string;
  links: NavLink[];
  photo: PhotoKey;
  caption: string;
  captionMeta?: string;
};
export type NavSection = {
  id: "dest" | "tours" | "svc";
  label: string;
  /** Matches the `section` prop pages pass to the header, for aria-current. */
  section: "destinations" | "tours" | "services";
  items: NavItem[];
  note?: string;
  all: NavLink;
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const lkTours = TOURS.filter((t) => t.dest === "lk");

const destinations: NavSection = {
  id: "dest",
  label: "Destinations",
  section: "destinations",
  items: [
    {
      id: "sri-lanka",
      name: DEST.lk.name,
      href: DEST.lk.href,
      line: "Culture, hills, two coasts and the parks.",
      links: [
        { label: "Overview", href: DEST.lk.href },
        { label: "Tours in Sri Lanka", href: `${DEST.lk.href}#sl-tours`, meta: `${lkTours.length} tours` },
        { label: "Places to visit", href: "/places" },
        { label: "When to go", href: `${DEST.lk.href}#sl-when` },
        { label: "Wildlife and parks", href: `${DEST.lk.href}#sl-wild` },
        { label: "Food", href: `${DEST.lk.href}#sl-food` },
      ],
      photo: "sigiriya",
      caption: "Sigiriya, the rock fortress",
      captionMeta: DEST.lk.meta,
    },
    {
      id: "maldives",
      name: DEST.mv.name,
      href: DEST.mv.href,
      line: "Atolls, house reefs and a villa over the water.",
      links: [
        { label: "Overview", href: DEST.mv.href },
        { label: "With Sri Lanka", href: "/destinations" },
        { label: "Plan a Maldives stay", href: "/plan-your-trip" },
      ],
      photo: "mvSandbar",
      caption: "A sandbar in the atolls",
      captionMeta: DEST.mv.meta,
    },
    {
      id: "both",
      name: "Sri Lanka and the Maldives",
      href: "/destinations",
      line: "A short flight apart. The atolls make a slow end to a Sri Lanka trip.",
      links: [
        { label: "How to combine them", href: "/destinations" },
        { label: "Sri Lanka", href: DEST.lk.href },
        { label: "The Maldives", href: DEST.mv.href },
        { label: "Plan both", href: "/plan-your-trip" },
      ],
      photo: "mvSunset",
      caption: "Villas under the palms at sunset",
    },
  ],
  note: `Coming soon: ${SOON.join(" · ")}`,
  all: { label: "All destinations", href: "/destinations" },
};

const tours: NavSection = {
  id: "tours",
  label: "Tours",
  section: "tours",
  items: TYPES.map((type) => {
    const list = TOURS.filter((t) => t.types.includes(type.t)).sort((a, b) => a.days - b.days);
    const href = `/packages?type=${encodeURIComponent(type.t)}`;
    const first = list[0];
    return {
      id: slug(type.t),
      name: type.t,
      href,
      line: type.d,
      links: [
        ...list.map((t) => ({ label: t.title, href: t.href, meta: `${t.days} days` })),
        { label: "When to go", href: "/when-to-go" },
      ],
      photo: type.photo,
      caption: photo(type.photo).place,
      captionMeta: first ? `${first.title} · ${first.days} days` : undefined,
    };
  }),
  all: { label: "All tours", href: "/packages" },
};

const serviceLinks: Record<string, NavLink[]> = {
  "Tailor-made trips": [
    { label: "See the tours", href: "/packages", meta: `${TOURS.length} tours` },
    { label: "How we plan", href: "/services" },
    { label: "When to go", href: "/when-to-go" },
    { label: "Plan your trip", href: "/plan-your-trip" },
  ],
  Weddings: [
    { label: "Weddings overview", href: "/weddings" },
    ...weddingStyles.map((w) => ({ label: w.name, href: `/weddings/${w.slug}` })),
    { label: "Plan a wedding", href: "/plan-your-trip" },
  ],
  "Group trips": [
    { label: "Group trips overview", href: "/group-vacations" },
    ...groupTypes.map((g) => ({ label: g.name, href: `/group-vacations/${g.slug}` })),
  ],
  "Vehicles and drivers": [
    { label: "All vehicles", href: "/vehicles" },
    ...vehicles.map((v) => ({ label: v.name, href: `/vehicles/${v.slug}`, meta: `Up to ${v.seats.max}` })),
  ],
};

const services: NavSection = {
  id: "svc",
  label: "Services",
  section: "services",
  items: SERVICES.map((s) => ({
    id: slug(s.t),
    name: s.t,
    href: s.t === "Tailor-made trips" ? "/services" : s.href,
    line: s.d,
    links: serviceLinks[s.t] ?? [{ label: s.go, href: s.href }],
    photo: s.photo,
    caption: photo(s.photo).place,
    captionMeta: s.t,
  })),
  all: { label: "All services", href: "/services" },
};

export const MEGA: NavSection[] = [destinations, tours, services];

/** Plain links after the three sections. */
export const NAV_LINKS: { label: string; href: string; section: "notes" | "about" }[] = [
  { label: "Travel notes", href: "/blog", section: "notes" },
  { label: "About", href: "/about", section: "about" },
];
