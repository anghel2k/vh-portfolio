"use client";

import { useRef, useState } from "react";
import { ArrowTopRightIcon, Pencil1Icon } from "@radix-ui/react-icons";

const screens = [
  { src: "/side-projects/doodl/daily-drawing.webp", en: "The daily drawing ritual", ro: "Ritualul desenului zilnic", altEn: "doodl. demo: welcome, daily prompt, drawing canvas and completed daily streak", altRo: "Demo doodl.: întâmpinare, tema zilei, foaia de desen și seria zilnică după postare" },
  { src: "/side-projects/doodl/friends-games.webp", en: "Friends, discovery & games", ro: "Prieteni, descoperire și jocuri", altEn: "doodl. demo: friends’ drawings, discovery, friend requests and drawing games", altRo: "Demo doodl.: desenele prietenilor, descoperire, cereri de prietenie și jocuri de desen" },
];
const copy = {
  en: {
    project: "A Digital Stage project", status: "Preparing for launch", title: "One doodle a day. A little more connection.",
    body: "A social drawing app built around a daily prompt. Draw by hand within 30 minutes, then unlock your friends’ doodles. A small creative ritual, with replay, collaborative drawing and multiplayer games.",
    role: "My role", roleValue: "Concept, product, UI/UX & full-stack development", platforms: "Platforms", platformValue: "iOS · Android · Web",
    stores: "App Store & Google Play release planned", features: ["Daily drawing", "Stroke replay", "Drawing together"], gallery: "App preview", demo: "Screens from the demo build", open: "Open full-size preview", select: "Choose an app preview",
  },
  ro: {
    project: "Un proiect Digital Stage", status: "În pregătire de lansare", title: "Un doodle pe zi. Mai aproape de prieteni.",
    body: "O aplicație socială de desen, construită în jurul unei teme zilnice. Desenezi de mână în 30 de minute, apoi descoperi doodle-urile prietenilor. Un mic ritual creativ, cu replay, desen în doi și jocuri multiplayer.",
    role: "Rolul meu", roleValue: "Concept, produs, UI/UX și dezvoltare full-stack", platforms: "Platforme", platformValue: "iOS · Android · Web",
    stores: "Urmează lansarea în App Store și Google Play", features: ["Desen zilnic", "Replay al desenului", "Desen în doi"], gallery: "Previzualizarea aplicației", demo: "Capturi din versiunea demo", open: "Deschide previzualizarea completă", select: "Alege o previzualizare",
  },
};

export default function DoodlFeature({ language }: { language: "en" | "ro" }) {
  const [selected, setSelected] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const t = copy[language];
  const screen = screens[selected];
  return <article className="doodlFeature" id="doodl" aria-labelledby="doodl-title">
    <div className="doodlOverview">
      <div className="doodlIdentity">
        <p className="doodlProject">{t.project}</p>
        <div className="doodlWordmark" translate="no">doodl<span>.</span></div>
        <span className="doodlStatus"><span aria-hidden="true" />{t.status}</span>
        <p className="doodlStores">{t.stores}</p>
      </div>
      <div className="doodlCopy">
        <h3 id="doodl-title">{t.title}</h3><p>{t.body}</p>
        <dl><div><dt>{t.role}</dt><dd>{t.roleValue}</dd></div><div><dt>{t.platforms}</dt><dd>{t.platformValue}</dd></div></dl>
        <ul className="doodlFeatures">{t.features.map(feature => <li key={feature}><Pencil1Icon aria-hidden="true" />{feature}</li>)}</ul>
      </div>
    </div>
    <section className="doodlGallery" aria-label={t.gallery}>
      <div className="doodlGalleryHeader"><span>{t.gallery}</span><div className="doodlPreviewChoices" role="group" aria-label={t.select}>{screens.map((item, index) => <button key={item.src} type="button" aria-pressed={selected === index} onClick={() => { setSelected(index); preview.current?.scrollTo({ left: 0, behavior: "instant" }); }}>{language === "en" ? item.en : item.ro}</button>)}</div></div>
      <p className="doodlSwipeHint">{language === "en" ? "Swipe to explore all four screens" : "Glisează pentru toate cele patru ecrane"}</p>
      <figure>
        <div className="doodlPreviewViewport" ref={preview} tabIndex={0} role="region" aria-label={language === "en" ? "Scrollable app screens" : "Ecrane ale aplicației, cu derulare orizontală"}><a className="doodlPreviewLink" href={screen.src} target="_blank" rel="noreferrer" aria-label={`${t.open}: ${language === "en" ? screen.en : screen.ro}`}>
          <img src={screen.src} width={1600} height={854} alt={language === "en" ? screen.altEn : screen.altRo} loading="lazy" decoding="async" />
          <span className="doodlExpand" aria-hidden="true"><ArrowTopRightIcon /></span>
        </a></div>
        <figcaption><strong>{language === "en" ? screen.en : screen.ro}</strong><span>{t.demo}</span></figcaption>
      </figure>
    </section>
  </article>;
}
