"use client";

import { error } from "console";
import Link from "next/link";
import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import { redirect } from "next/navigation";


export default function Page() {
  // TO DO: Milestone 2
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password != confirmPass) {
      setError("Your passwords do not match");
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setError(error.message);
        // ..
      });
    redirect('/');
  }
  return (
    <div>
      <div className="navbar">
                <Link href="/">Home</Link>
                <a>News</a>
                <Link href="/sign-in">Sign In</Link>
                <Link href="/contact-us">Contact Us</Link>
                <audio controls className="">
                    <source src="/music/funk.mp3" type="audio/mpeg" />
                </audio>
                <div style={{ marginLeft: "auto", marginTop: "-10px" }}>
                    <form
                        action="/search"
                        method="get"
                        style={{ display: "inline-flex", alignItems: "center" }}
                    >
                        <label htmlFor="search-input" className="visually-hidden"></label>

                        <input
                            type="search"
                            id="search-input"
                            name="q"
                            placeholder="Search..."
                            style={{ marginRight: "8px" }}
                        />
                    </form>
                </div>
            </div>
      <div className='relative w-screen min-h-screen'>
        <div className="container mx-auto py-6 w-3xl">
          <div className='bg-slate-200 dark:bg-zinc-800 rounded-lg px-6 py-8 ring shadow-lg ring-gray-900/5 w-'>
            <div className="flex flex-1 justify-center items-center">
              <h1 className="text-lg text-center">Create an account with us!</h1>
            </div>
            <div className="w-full m-w-xs mt-15 dark:bg-zinc-700 rounded-lg bg-slate-300">
              <form className="shadow-md rounded px-8 pt-6 pb-8 mb-4" onSubmit={onSubmit} >
                <div className="mb-4">
                  <label className="block dark:text-slate-100 text-gray-700 text-sm font-bold mb-2 rounded-lg" htmlFor="username">
                    Email
                  </label>
                  <input className="shadow appearance-none bg-white rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100 leading-tighy focus:outline-none focus:shadow-outline dark:bg-zinc-800" id="username" type="text" placeholder="ilovemusic@archivalsounds" onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="mb-6">
                  <label className="block dark:text-slate-100 text-gray-700 text-sm font-bold mb-2 rounded-lg" htmlFor="password">
                    Password
                  </label>
                  <input className="shadow bg-white appearance-none rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100 leading-tighy focus:outline-none focus:shadow-outline dark:bg-zinc-800" id="password" type="password" placeholder="*********" onChange={e => setPassword(e.target.value)} required />
                </div>
                <div className="mb-6">
                  <label className="block dark:text-slate-100 text-gray-700 text-sm font-bold mb-2 rounded-lg" htmlFor="password">
                    Confirm Password
                  </label>
                  <input className="shadow bg-white appearance-none rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100 leading-tighy focus:outline-none focus:shadow-outline dark:bg-zinc-800" id="password" type="password" placeholder="*********" onChange={e => setConfirmPass(e.target.value)} required />
                </div>
                <div className=" flex items-center justify-between">
                  <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                    Create User
                  </button>
                  <div style={{textAlign: "right"}}>
                  <Link href={'/'} className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                    Return Home
                  </Link>
                </div>
                </div>
                
              </form>
            </div>
          </div>
          <div className="px-32 py-8">
            {error && (
              <h1>{error}</h1>
            )}
          </div>
        </div>
      </div>
    </div>

  )

}
