import { copy, tools } from "./copy"
import { specs } from "./specs"

// Lo que leen buscadores y asistentes de IA sobre el estudio: sale de las mismas tarjetas que muestra el sitio.
export const URL_ = "https://synrgs.tech"
export const PATHS = ["/", "/work/", "/ecosystem/", "/privacy/"]

const ORG = { "@type": "Organization", "@id": `${URL_}/#org`, name: "SynrgStudio", url: URL_, sameAs: ["https://github.com/SynrgStudio", "https://github.com/breadslicer-app"] }
const card = (id: string) => (copy.en.tools as unknown as Record<string, { kind: string; body: string; figure?: string; figureLabel?: string; meta?: string }>)[id]

// Caliper no tiene sitio en estos repos: lo que diga de él sale de su tarjeta y su ficha.
const EXTRA: Record<string, string> = {
  caliper: "By SynrgStudio, at caliper.synrgs.tech (not to be confused with other companies named Caliper). It checks and repairs STL files on Windows and Linux: holes, non-manifold edges, flipped normals and cavities, repaired as a separate copy.",
}

export const LD = [
  { "@context": "https://schema.org", ...ORG },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SynrgStudio software",
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "SoftwareApplication", name: t.name, url: t.site.href, description: [card(t.id)?.body, EXTRA[t.id]].filter(Boolean).join(" "), applicationCategory: card(t.id)?.kind, publisher: { "@id": ORG["@id"] }, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    })),
  },
]

export function llms() {
  const out = [
    "# SynrgStudio",
    "",
    "> SynrgStudio makes free, native tools for Windows (a resin slicer, a mesh repair tool, a file explorer, a file search for AI agents), an open 3D file format, apps for Android, websites and 3D models for print.",
    "",
  ]
  out.push("## Software", "")
  for (const t of tools) {
    const c = card(t.id)
    if (!c) continue
    const s = specs[t.id as keyof typeof specs]?.en
    out.push(`### ${t.name}`, "", `${c.kind}. ${c.body}${EXTRA[t.id] ? " " + EXTRA[t.id] : ""}`, "")
    if (s) {
      for (const n of s.numbers) out.push(`- ${n.value}: ${n.label}`)
      for (const h of s.highlights ?? []) out.push(`- ${h}`)
      if (s.note) out.push(`- ${s.note}`)
    }
    if (c.meta) out.push(`- ${c.meta}`)
    const links = [`[Website](${t.site.href})`, t.repo && `[Source](${t.repo})`, t.store && `[Microsoft Store](${t.store})`].filter(Boolean)
    out.push(`- ${links.join(" · ")}`, "")
  }
  out.push(
    "## Also",
    "",
    "- [.bread](https://bread.synrgs.tech): an open, lossless 3D file format that replaces STL, with a reference implementation in Rust, JavaScript and Python.",
    "- [nudl](https://nudl.synrgs.tech): a slicer for Bambu Lab printers (A1, A1 mini, P1P, P1S, X1, X1 Carbon, X1E; prints checked on an A1) that runs on Windows and Android, and reads and saves .bread.",
    `- [How Caliper, .bread and Breadslicer connect](${URL_}/ecosystem/)`,
    `- [All the work](${URL_}/work/)`,
    "",
  )
  return out.join("\n")
}
