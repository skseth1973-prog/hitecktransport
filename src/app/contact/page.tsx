"use client";

import { useState } from "react";

export default function ContactPage() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/contact", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        phone,
        message,
      }),
    });

    const data = await res.json();

    setLoading(false);

    if (data.success) {

      alert("Message Sent Successfully!");

      setName("");
      setPhone("");
      setMessage("");

    } else {

      alert("Failed To Send Message");

    }
  }

  return (
    <main className="pt-32 pb-24 bg-white min-h-screen">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <div>

          <h1 className="text-5xl font-black mb-8">
            Contact Us
          </h1>

          <p className="text-slate-600 text-lg leading-9 mb-10">

            Need relocation or logistics support?
            Contact Hiteck Transport today.

          </p>

          <div className="space-y-5 text-lg">

            <p>📞 +91 9337176600</p>

            <p>📧 hiteck_packers@yahoo.com</p>

            <p>
              📍 Plot No- S3/96,
              Mancheswar Industrial Estate,
              Rasulgarh
            </p>

          </div>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="bg-slate-50 p-10 rounded-[40px] shadow-2xl space-y-6"
        >

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-5 rounded-2xl border border-slate-200"
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-5 rounded-2xl border border-slate-200"
            required
          />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-5 rounded-2xl border border-slate-200 h-40"
            required
          />

          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-400 transition text-white py-5 rounded-2xl font-semibold text-lg"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>

    </main>
  );
}