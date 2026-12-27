"use client";

import React, { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";

export function ConsultationForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      "Hello MAHAL INTERIOR LLP,",
      "I would like to book an interior consultation.",
      "",
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Location: ${location.trim()}`,
      `Required Service: ${service}`,
      message.trim() ? `Project Details: ${message.trim()}` : "",
    ].filter(Boolean);

    const url = getWhatsAppUrl(lines.join("\n"));
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-onyx/80"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full border border-onyx/25 bg-porcelain px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:border-espresso focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-onyx/80"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-2 w-full border border-onyx/25 bg-porcelain px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:border-espresso focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="location"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-onyx/80"
          >
            Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Nadapuram, Kozhikode"
            className="mt-2 w-full border border-onyx/25 bg-porcelain px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:border-espresso focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-onyx/80"
          >
            Required Service *
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 w-full border border-onyx/25 bg-porcelain px-4 py-3 text-sm text-onyx focus:border-espresso focus:outline-none"
          >
            {SERVICES.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Full Home / Commercial Turnkey">
              Full Home / Commercial Turnkey
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium uppercase tracking-[0.2em] text-onyx/80"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your space, timeline, or design preferences..."
          className="mt-2 w-full border border-onyx/25 bg-porcelain px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:border-espresso focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-3 bg-onyx px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-porcelain transition hover:bg-espresso sm:w-auto"
      >
        <MessageCircle className="h-4 w-4 text-limestone" />
        Continue to WhatsApp Enquiry
      </button>

      {preparedUrl && (
        <div
          role="status"
          className="border border-bronze/40 bg-limestone p-4 text-sm text-espresso"
        >
          <p>
            Your enquiry has been formatted for WhatsApp. Please press{" "}
            <strong>Send</strong> inside WhatsApp to complete your submission.
          </p>
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-onyx underline underline-offset-4"
          >
            Open WhatsApp Enquiry Again
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </form>
  );
}
