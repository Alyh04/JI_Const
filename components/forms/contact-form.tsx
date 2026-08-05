"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  buildContactMailto,
  openMailClient,
  type ContactFormData,
} from "@/lib/forms"

const INITIAL_DATA: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
}

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_DATA)
  const [sent, setSent] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    openMailClient(buildContactMailto(formData))
    setSent(true)
  }

  if (sent) {
    return (
      <div className="text-center py-16">
        <p className="text-2xl font-bold text-white mb-3">Merci !</p>
        <p className="text-white/70">
          Votre messagerie va s&apos;ouvrir avec le message pré-rempli.
          Si ce n&apos;est pas le cas, écrivez-nous directement sur
          contact@jiconstruction.fr
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <FieldSet>
          <Field>
            <FieldLabel htmlFor="contact-name" className="text-white">
              Nom complet
            </FieldLabel>
            <Input
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Jean Dupont"
              required
              className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="contact-email" className="text-white">
              Email
            </FieldLabel>
            <Input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Ex: jean.dupont@email.com"
              required
              className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="contact-subject" className="text-white">
              Objet de votre demande
            </FieldLabel>
            <Input
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Ex: Renseignement bungalow Le Lodge"
              required
              className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="contact-message" className="text-white">
              Votre message
            </FieldLabel>
            <Textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Votre message..."
              required
              className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
            />
          </Field>
        </FieldSet>
        <div className="pt-4">
          <Button type="submit" size="lg" className="w-full">
            Envoyer le message
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
