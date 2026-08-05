export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface DevisFormData {
  name: string
  email: string
  phone: string
  type: string
  budget: string
  message: string
}

export const DEVIS_PROJECT_TYPES = [
  { value: "btp", label: "Construction BTP générale" },
  { value: "bungalow", label: "Conception Bungalow" },
  { value: "renov", label: "Rénovation de maison" },
  { value: "other", label: "Autre aménagement" },
] as const

export const DEVIS_BUDGETS = [
  { value: "under-10", label: "Moins de 10k €" },
  { value: "10-50", label: "10k € à 50k €" },
  { value: "50-150", label: "50k € à 150k €" },
  { value: "above-150", label: "Plus de 150k €" },
] as const

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@jiconstruction.fr"

function buildMailto({
  to,
  subject,
  body,
}: {
  to: string
  subject: string
  body: string
}) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildContactMailto(data: ContactFormData): string {
  const subject = `[Contact] ${data.subject}`
  const body = [
    `Nom complet : ${data.name}`,
    `Email : ${data.email}`,
    "",
    data.message,
  ].join("\n")

  return buildMailto({ to: CONTACT_EMAIL, subject, body })
}

export function buildDevisMailto(data: DevisFormData): string {
  const typeLabel =
    DEVIS_PROJECT_TYPES.find((type) => type.value === data.type)?.label ??
    data.type
  const budgetLabel =
    DEVIS_BUDGETS.find((budget) => budget.value === data.budget)?.label ??
    data.budget

  const subject = `[Demande de devis] ${data.name}`
  const body = [
    `Nom complet : ${data.name}`,
    `Email : ${data.email}`,
    `Téléphone : ${data.phone}`,
    `Type de projet : ${typeLabel}`,
    `Budget estimé : ${budgetLabel}`,
    "",
    data.message,
  ].join("\n")

  return buildMailto({ to: CONTACT_EMAIL, subject, body })
}

export function openMailClient(mailtoUrl: string): void {
  window.location.assign(mailtoUrl)
}
