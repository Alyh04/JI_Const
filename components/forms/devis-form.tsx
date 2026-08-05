"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  buildDevisMailto,
  DEVIS_BUDGETS,
  DEVIS_PROJECT_TYPES,
  openMailClient,
  type DevisFormData,
} from "@/lib/forms"

const INITIAL_DATA: DevisFormData = {
  name: "",
  email: "",
  phone: "",
  type: "btp",
  budget: "10-50",
  message: "",
}

export function DevisForm() {
  const [formData, setFormData] = useState<DevisFormData>(INITIAL_DATA)
  const [sent, setSent] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    openMailClient(buildDevisMailto(formData))
    setSent(true)
  }

  if (sent) {
    return (
      <div className="py-16 text-center">
        <p className="mb-3 text-2xl font-bold text-white">Demande envoyée !</p>
        <p className="text-white/70">
          Votre messagerie va s&apos;ouvrir avec votre demande de devis
          pré-remplie. Nous revenons vers vous sous 48h ouvrées.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <FieldSet>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="devis-name" className="text-white">
                Nom complet
              </FieldLabel>
              <Input
                id="devis-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex: Jean Dupont"
                required
                className="border-white/30 bg-white/20 text-white placeholder:text-white/50 focus:border-white/60"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="devis-phone" className="text-white">
                Téléphone
              </FieldLabel>
              <Input
                id="devis-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Ex: 06 12 34 56 78"
                required
                className="border-white/30 bg-white/20 text-white placeholder:text-white/50 focus:border-white/60"
              />
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="devis-email" className="text-white">
              Adresse Email
            </FieldLabel>
            <Input
              id="devis-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Ex: jean.dupont@email.com"
              required
              className="border-white/30 bg-white/20 text-white placeholder:text-white/50 focus:border-white/60"
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="devis-type" className="text-white">
                Type de projet
              </FieldLabel>
              <select
                id="devis-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white focus:border-white/60 focus:outline-none"
              >
                {DEVIS_PROJECT_TYPES.map((type) => (
                  <option
                    key={type.value}
                    value={type.value}
                    className="text-neutral-900"
                  >
                    {type.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field>
              <FieldLabel htmlFor="devis-budget" className="text-white">
                Budget estimé (€)
              </FieldLabel>
              <select
                id="devis-budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white focus:border-white/60 focus:outline-none"
              >
                {DEVIS_BUDGETS.map((budget) => (
                  <option
                    key={budget.value}
                    value={budget.value}
                    className="text-neutral-900"
                  >
                    {budget.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="devis-message" className="text-white">
              Description des travaux
            </FieldLabel>
            <Textarea
              id="devis-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Décrivez votre projet avec le plus de précisions possibles..."
              required
              className="border-white/30 bg-white/20 text-white placeholder:text-white/50 focus:border-white/60"
            />
          </Field>
        </FieldSet>
        <div className="pt-4">
          <Button type="submit" size="lg" className="w-full">
            Envoyer la demande
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
