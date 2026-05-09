"use client";

import { useState } from "react";

import toast from "react-hot-toast";

const ContactForm = () => {
  const [loading, setLoading] =
    useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(
      e.currentTarget
    );

    const response = await fetch(
      "https://formspree.io/f/mqenygkn",
      {
        method: "POST",
        body: formData,

        headers: {
          Accept: "application/json",
        },
      }
    );

    if (response.ok) {
      toast.success(
        "Message sent successfully!"
      );

      e.currentTarget.reset();
    } else {
      toast.error(
        "Failed to send message."
      );
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass rounded-3xl p-8 space-y-6"
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
      />

      <textarea
        name="message"
        placeholder="Your Message"
        required
        rows={5}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
      />

      <button
        type="submit"
        disabled={loading}
        className="px-6 py-4 rounded-full bg-violet-600 hover:bg-violet-500 transition-all duration-300"
      >
        {loading
          ? "Sending..."
          : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;