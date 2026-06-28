"use client";

import { useState } from "react";
import { Eyebrow, Section } from "@/components/shared";

const faqs = [
  ["Hvad er RF?", "RF betyder relativ fugtighed, angivet i procent. Det viser, hvor tæt luften er på at være mættet med vanddamp ved den aktuelle temperatur."],
  ["Hvorfor er RF alene ikke nok at måle?", "60 % RF er ikke det samme ved 8 °C som ved 20 °C. På vandværker skal RF altid vurderes sammen med temperatur og dugpunkt — ellers ser man kun en del af billedet."],
  ["Hvad er dugpunkt?", "Dugpunkt er den temperatur, ved hvilken luften bliver mættet med vanddamp. Hvis en røroverflade er koldere end luftens dugpunkt, opstår der kondens på røret."],
  ["Kan man beholde den eksisterende affugter?", "Nogle gange ja. Har den kapacitet nok, kan effekten ofte forbedres markant med bedre rørføring, placering, følerplacering eller styring. Vi vurderer det som en del af fugtchecket."],
  ["Hvornår vælger man adsorptionsaffugter frem for kondensaffugter?", "Typisk på kolde vandværker, ved kolde rør, eller når man skal holde dugpunktet lavt og stabilt hele året. Adsorptionsaffugtere er ikke afhængige af høj lufttemperatur for at levere fuld kapacitet."],
  ["Laver I eltilslutning?", "Eltilslutning udføres efter gældende regler og i samarbejde med autoriseret elinstallatør, hvor det kræves."],
  ["Kan anlægget kobles til online overvågning?", "Ja. Hvis affugter og styring understøtter det, kan der laves signaler for drift, alarm, fugt, temperatur, dugpunkt og service — til integration med vandværkets eksisterende automatik eller SRO-system."],
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" className="bg-offwhite">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-deep md:text-4xl">
          Spørgsmål om fugt og dugpunkt
        </h2>
      </div>
      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map(([question, answer], index) => {
          const isOpen = index === openIndex;
          return (
            <div key={question} className="overflow-hidden rounded-lg bg-white shadow-soft">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading font-bold text-deep focus:outline-none focus:ring-2 focus:ring-accent focus:ring-inset"
              >
                <span>{question}</span>
                <span className="text-2xl text-accent" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 leading-7 text-muted">{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
