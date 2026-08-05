import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { ContactForm } from "./contact-form"
import { openMailClient } from "@/lib/forms"

vi.mock("@/lib/forms", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/forms")>()
  return {
    ...actual,
    openMailClient: vi.fn(),
  }
})

describe("ContactForm", () => {
  beforeEach(() => {
    vi.mocked(openMailClient).mockClear()
  })

  it("affiche tous les champs du formulaire", () => {
    render(<ContactForm />)

    expect(screen.getByLabelText("Nom complet")).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByLabelText("Objet de votre demande")).toBeInTheDocument()
    expect(screen.getByLabelText("Votre message")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Envoyer le message" })
    ).toBeInTheDocument()
  })

  it("ouvre le client mail avec les données saisies lors de l'envoi", async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText("Nom complet"), "Jean Dupont")
    await user.type(screen.getByLabelText("Email"), "jean@example.com")
    await user.type(screen.getByLabelText("Objet de votre demande"), "Question")
    await user.type(screen.getByLabelText("Votre message"), "Bonjour,")

    await user.click(screen.getByRole("button", { name: "Envoyer le message" }))

    expect(openMailClient).toHaveBeenCalledTimes(1)
    const mailto = vi.mocked(openMailClient).mock.calls[0][0]
    expect(mailto).toContain("mailto:")
    expect(mailto).toContain(encodeURIComponent("Jean Dupont"))
  })

  it("affiche un message de confirmation après l'envoi", async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText("Nom complet"), "Jean Dupont")
    await user.type(screen.getByLabelText("Email"), "jean@example.com")
    await user.type(screen.getByLabelText("Objet de votre demande"), "Test")
    await user.type(screen.getByLabelText("Votre message"), "Message")

    await user.click(screen.getByRole("button", { name: "Envoyer le message" }))

    expect(screen.getByText("Merci !")).toBeInTheDocument()
  })
})
