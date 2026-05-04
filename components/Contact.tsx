"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.target;

    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("Wiadomość wysłana ✅");
      form.reset();
    } else {
      setStatus("Błąd wysyłki ❌");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nagłówek */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Skontaktuj się z nami
          </h2>
          <p className="text-gray-600 text-lg sm:text-xl">
            Masz pytania? Napisz do nas, odpowiemy jak najszybciej.
          </p>
        </div>

        {/* Formularz */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 mx-auto max-w-4xl grid gap-6 md:grid-cols-2"
        >
          {/* Lewa kolumna (name + email) */}
          <div className="space-y-6 md:col-span-1">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Imię i nazwisko
              </label>
              <input
                name="name"
                required
                placeholder="Imię i nazwisko"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="twoj@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
            </div>
          </div>

          {/* Prawa kolumna (wiadomość + button) */}
          <div className="space-y-6 md:col-span-1">
            <div className="h-full flex flex-col">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Wiadomość
              </label>
              <textarea
                name="message"
                rows={7}
                required
                placeholder="Napisz swoją wiadomość..."
                className="w-full flex-grow px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition resize-none"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Wysyłanie..." : "Wyślij wiadomość"}
              </button>
            </div>

            {status && (
              <p
                className={`text-center text-sm ${
                  status.includes("✅") ? "text-green-600" : "text-red-500"
                }`}
              >
                {status}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}