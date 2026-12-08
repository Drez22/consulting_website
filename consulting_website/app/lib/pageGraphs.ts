// Page-specific JSON-LD graphs for pages whose nodes go beyond a plain WebPage.
// Built only from content already shown on each page.

import { routes } from "../content/registry";
import { practices } from "../content/practices";
import { collection, featured } from "../content/work";
import type { EventItem } from "../events/data";
import { faq, lifecycle } from "../content/privateLending";
import { absUrl, graph, ids, pageNodes, routeNodes } from "./jsonld";

const org = { "@id": ids.organization };
const person = { "@id": ids.person };
const us = { "@type": "Country", name: "United States" };

function itemList(items: { name: string; url: string }[]) {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: it.url })),
  };
}

export function capabilitiesGraph() {
  const services = practices.map((p) => ({
    "@type": "Service",
    "@id": `${absUrl(routes.capabilities.path)}#${p.id}`,
    name: p.name,
    serviceType: p.name,
    description: p.promise,
    url: `${absUrl(routes.capabilities.path)}#${p.id}`,
    provider: org,
    areaServed: us,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: p.name,
      itemListElement: p.capabilities.map((c) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: c },
      })),
    },
  }));
  return graph(
    routeNodes("capabilities", {
      extra: {
        about: org,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: services.length,
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@id": s["@id"] } })),
        },
      },
    }),
    services,
  );
}

export function assessmentGraph() {
  const r = routes.assessment;
  const serviceId = `${absUrl(r.path)}#service`;
  return graph(routeNodes("assessment", { extra: { mainEntity: { "@id": serviceId } } }), [
    {
      "@type": "Service",
      "@id": serviceId,
      name: r.title,
      serviceType: "Data and AI readiness assessment",
      description: r.description,
      url: absUrl(r.path),
      provider: org,
      areaServed: us,
      // Fixed scope and price, as stated on the page.
      offers: { "@type": "Offer", price: "14000", priceCurrency: "USD", url: absUrl(r.path) },
    },
  ]);
}

export function workGraph() {
  const work = absUrl(routes.work.path);
  const items = [
    { name: routes.fdi.title, url: absUrl(routes.fdi.path) },
    ...featured.map((f) => ({ name: f.title, url: `${work}#${f.id}` })),
    ...collection.flatMap((g) => g.items.map((it) => ({ name: it.title, url: `${work}#${it.id}` }))),
  ];
  return graph(routeNodes("work", { type: "CollectionPage", extra: { mainEntity: itemList(items) } }));
}

export function caseStudyGraph() {
  const r = routes.fdi;
  const url = absUrl(r.path);
  return graph(
    routeNodes("fdi", {
      trail: [
        { name: routes.work.title, path: routes.work.path },
        { name: r.title, path: r.path },
      ],
      extra: { mainEntity: { "@id": `${url}#article` } },
    }),
    [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: r.title,
        description: r.description,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: absUrl("/opengraph-image"),
        author: person,
        publisher: org,
        datePublished: "2026-12-07",
        dateModified: r.updated,
        articleSection: "Case study",
        about: [{ "@type": "Thing", name: "Private Lending" }],
        inLanguage: "en-US",
      },
    ],
  );
}

export function insightsGraph(events: EventItem[]) {
  const items = [...events]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((e) => ({ name: e.title, url: absUrl(`/events/${e.slug}`) }));
  return graph(routeNodes("insights", { type: "CollectionPage", extra: { mainEntity: itemList(items) } }));
}

export function eventGraph(event: EventItem) {
  const path = `/events/${event.slug}`;
  const url = absUrl(path);
  const online = /virtual|online/i.test(event.venue);
  return graph(
    pageNodes({
      path,
      name: event.title,
      description: event.summary,
      trail: [
        { name: routes.insights.title, path: routes.insights.path },
        { name: event.title, path },
      ],
      extra: { mainEntity: { "@id": `${url}#event` } },
    }),
    [
      {
        "@type": "Event",
        "@id": `${url}#event`,
        name: event.title,
        description: event.summary,
        url,
        startDate: event.date,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: online
          ? "https://schema.org/OnlineEventAttendanceMode"
          : "https://schema.org/OfflineEventAttendanceMode",
        location: online ? { "@type": "VirtualLocation", url } : { "@type": "Place", name: event.venue },
        performer: person,
      },
    ],
  );
}

export function privateLendingGraph() {
  const r = routes.privateLending;
  const url = absUrl(r.path);
  const lender = { "@type": "BusinessAudience", audienceType: "Private lenders" };
  const stages = lifecycle.stages.map((s) => ({
    "@type": "Service",
    "@id": `${url}#${s.id}`,
    name: `${s.name} for private lenders`,
    serviceType: s.name,
    description: s.summary,
    url: `${url}#${s.id}`,
    provider: org,
    areaServed: us,
    audience: lender,
  }));
  return graph(
    routeNodes("privateLending", {
      type: ["WebPage", "FAQPage"],
      trail: [{ name: "Private Lending", path: r.path }],
      extra: {
        about: [{ "@type": "Thing", name: "Private Lending" }, ...stages.map((s) => ({ "@id": s["@id"] }))],
        audience: lender,
        mentions: [
          { "@type": "Article", "@id": `${absUrl(routes.fdi.path)}#article`, headline: routes.fdi.title, url: absUrl(routes.fdi.path) },
          ...["intelligent-servicing-automation", "marketing-attribution-ecosystem", "credit-risk-delinquency-modeling"].map((id) => ({
            "@type": "CreativeWork",
            name: featured.find((f) => f.id === id)?.title,
            url: `${absUrl(routes.work.path)}#${id}`,
          })),
        ],
        mainEntity: faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    }),
    stages,
  );
}
