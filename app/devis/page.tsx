"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function DevisPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "btp",
    budget: "10-50",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form data: ", formData);
  };

  return (
    <div className="bg-white min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/pourcentage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-white/70">Estimation Gratuite</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-2">Demande de Devis</h1>
            <p className="text-white/60 mt-2 text-sm md:text-base">
              Remplissez ce formulaire pour recevoir une estimation de vos travaux.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <FieldSet>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="devis-name" className="text-white">Nom complet</FieldLabel>
                    <Input
                      id="devis-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ex: Jean Dupont"
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="devis-phone" className="text-white">Téléphone</FieldLabel>
                    <Input
                      id="devis-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Ex: 06 12 34 56 78"
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="devis-email" className="text-white">Adresse Email</FieldLabel>
                  <Input
                    id="devis-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Ex: jean.dupont@email.com"
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
                  />
                </Field>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="devis-type" className="text-white">Type de projet</FieldLabel>
                    <select
                      id="devis-type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white text-sm w-full focus:outline-none focus:border-white/60"
                    >
                      <option value="btp" className="text-neutral-900">Construction BTP générale</option>
                      <option value="bungalow" className="text-neutral-900">Conception Bungalow</option>
                      <option value="renov" className="text-neutral-900">Rénovation de maison</option>
                      <option value="other" className="text-neutral-900">Autre aménagement</option>
                    </select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="devis-budget" className="text-white">Budget estimé (€)</FieldLabel>
                    <select
                      id="devis-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white text-sm w-full focus:outline-none focus:border-white/60"
                    >
                      <option value="under-10" className="text-neutral-900">Moins de 10k €</option>
                      <option value="10-50" className="text-neutral-900">10k € à 50k €</option>
                      <option value="50-150" className="text-neutral-900">50k € à 150k €</option>
                      <option value="above-150" className="text-neutral-900">Plus de 150k €</option>
                    </select>
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="devis-message" className="text-white">Description des travaux</FieldLabel>
                  <Textarea
                    id="devis-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Décrivez votre projet avec le plus de précisions possibles..."
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:border-white/60"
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
        </div>
      </div>
    </div>
  );
}
