"use client";

import Link from "next/link";
import { useState } from "react";
import { db } from "../../../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function Page() {
  // REAL STATE VARIABLES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  // HANDLE SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      await addDoc(collection(db, "contactMessages"), {
        name,
        email,
        message,
        createdAt: Timestamp.now(),
      });

      setStatus("Message sent!");

      // Reset form
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("Error sending message.");
    }
  };

  return (
    <div className="contactbackground">
      <div className="navbar">
        <Link href="/">Home</Link>
        <Link href="/news">News</Link>
        <Link href="/sign-in">Sign In</Link>
        <Link href="/contact-us">Contact Us</Link>

        <audio controls>
          <source src="/music/funk.mp3" type="audio/mpeg" />
        </audio>

        <div style={{ marginLeft: "auto", marginTop: "-10px" }}>
          <form action="/search" method="get">
            <input type="search" name="q" placeholder="Search..." />
          </form>
        </div>
      </div>

      <div className="container mx-auto py-6 w-3xl">
        <div className="flex justify-center items-center">
          <h1 className="text-lg text-center mt-12">Contact Us!</h1>
        </div>

        
          <form onSubmit={handleSubmit} className="shadow-md rounded px-8 pt-6 pb-8 mb-4">

            <div className="mb-4">
              <label className="block text-gray-700 dark:text-slate-100 text-sm font-bold mb-2">
                Name
              </label>
              <input
                type="text"
                className="shadow bg-white dark:bg-zinc-800 rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100"
                placeholder="HunnidBandSam"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 dark:text-slate-100 text-sm font-bold mb-2">
                Email
              </label>
              <input
                type="email"
                className="shadow bg-white dark:bg-zinc-800 rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100"
                placeholder="ilovemusic@archivalsounds.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 dark:text-slate-100 text-sm font-bold mb-2">
                Message
              </label>
              <textarea
                className="shadow bg-white dark:bg-zinc-800 rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100"
                placeholder="#LetsCollabTwin"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                required
              />
            </div>

            <button
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded"
              type="submit"
            >
              Submit
            </button>

            {status && (
              <p className="mt-4 text-center text-white">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    
  );
}
