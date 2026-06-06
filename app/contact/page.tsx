"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Send message: ", formData);
  };

  return (
    <div className="bg-white min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Form */}
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-6">Écrivez-nous</h2>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <FieldSet>
                <Field>
                  <FieldLabel htmlFor="contact-name" className="text-white">Nom complet</FieldLabel>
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
                  <FieldLabel htmlFor="contact-email" className="text-white">Email</FieldLabel>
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
                  <FieldLabel htmlFor="contact-subject" className="text-white">Objet de votre demande</FieldLabel>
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
                  <FieldLabel htmlFor="contact-message" className="text-white">Votre message</FieldLabel>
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
        </div>
      </div>
    </div>
  );
}
