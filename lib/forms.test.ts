import { describe, expect, it } from "vitest"
import { buildContactMailto, buildDevisMailto, CONTACT_EMAIL } from "./forms"

describe("buildContactMailto", () => {
  it("génère un lien mailto vers l'adresse de contact", () => {
    const mailto = buildContactMailto({
      name: "Jean Dupont",
      email: "jean@example.com",
      subject: "Renseignement bungalow",
      message: "Bonjour,",
    })

    expect(mailto).toContain("mailto:")
    expect(mailto).toContain(CONTACT_EMAIL)
    expect(mailto).toContain(
      encodeURIComponent("[Contact] Renseignement bungalow")
    )
    expect(mailto).toContain(encodeURIComponent("Nom complet : Jean Dupont"))
  })
})

describe("buildDevisMailto", () => {
  it("traduit les valeurs de type et de budget en libellés", () => {
    const mailto = buildDevisMailto({
      name: "Marie Martin",
      email: "marie@example.com",
      phone: "0600000000",
      type: "bungalow",
      budget: "10-50",
      message: "Projet de bungalow",
    })

    expect(mailto).toContain(
      encodeURIComponent("Type de projet : Conception Bungalow")
    )
    expect(mailto).toContain(
      encodeURIComponent("Budget estimé : 10k € à 50k €")
    )
    expect(mailto).toContain(
      encodeURIComponent("[Demande de devis] Marie Martin")
    )
  })

  it("gère les valeurs inconnues sans erreur", () => {
    const mailto = buildDevisMailto({
      name: "A",
      email: "a@example.com",
      phone: "0600000000",
      type: "inconnu",
      budget: "inconnu",
      message: "",
    })

    expect(mailto).toContain("mailto:")
    expect(mailto).toContain(encodeURIComponent("Type de projet : inconnu"))
  })
})
