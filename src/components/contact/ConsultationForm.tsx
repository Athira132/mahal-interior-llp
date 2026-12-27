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
            className="block text-xs font-medium uppercase tracking-[0.2em] text-charcoal/80"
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
            className="mt-2 w-full border border-charcoal/25 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-walnut focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-charcoal/80"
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
            className="mt-2 w-full border border-charcoal/25 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-walnut focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="location"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-charcoal/80"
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
            className="mt-2 w-full border border-charcoal/25 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-walnut focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-medium uppercase tracking-[0.2em] text-charcoal/80"
          >
            Required Service *
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 w-full border border-charcoal/25 bg-ivory px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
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
          className="block text-xs font-medium uppercase tracking-[0.2em] text-charcoal/80"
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
          className="mt-2 w-full border border-charcoal/25 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-walnut focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-3 bg-charcoal px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition hover:bg-walnut sm:w-auto"
      >
        <MessageCircle className="h-4 w-4 text-champagne" />
        Continue to WhatsApp Enquiry
      </button>

      {preparedUrl && (
        <div
          role="status"
          className="border border-walnut/30 bg-ivory p-4 text-sm text-charcoal/85"
        >
          <p>
            Your enquiry has been formatted for WhatsApp. Please press{" "}
            <strong>Send</strong> inside WhatsApp to complete your submission.
          </p>
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-walnut underline underline-offset-4"
          >
            Open WhatsApp Enquiry Again
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </form>
  );
}
