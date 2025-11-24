"use client";
import Link from "next/link";
import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import { redirect } from "next/navigation";

export default function Page() {
    function setConfirmPass(value: string): void {
        throw new Error("Function not implemented.");
    }

    function setPassword(value: string): void {
        throw new Error("Function not implemented.");
    }

    function setEmail(value: string): void {
        throw new Error("Function not implemented.");
    }

    return (
    <div className="contactbackground">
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
            <div>
        <div className="container mx-auto py-6 w-3xl">
          <div>
            <div className="flex flex-1 justify-center items-center">
              <h1 className="text-lg text-center" style={{ marginTop: "50px" }}>Contact Us!</h1>
            </div>
            <div className="w-full m-w-xs mt-15 dark:bg-zinc-700 rounded-lg bg-slate-300" >
              <form className="shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <div className="mb-4">
                  <label className="block dark:text-slate-100 text-gray-700 text-sm font-bold mb-2 rounded-lg" htmlFor="username">
                    Name
                  </label>
                  <input className="shadow appearance-none bg-white rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100 leading-tighy focus:outline-none focus:shadow-outline dark:bg-zinc-800" id="username" type="text" placeholder="HunnidBandSam" onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="mb-6">
                  <label className="block dark:text-slate-100 text-gray-700 text-sm font-bold mb-2 rounded-lg" htmlFor="password">
                    Email
                  </label>
                  <input className="shadow bg-white appearance-none rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100 leading-tighy focus:outline-none focus:shadow-outline dark:bg-zinc-800" id="password" type="password" placeholder="ilovemusic@archivalsounds" onChange={e => setPassword(e.target.value)} required />
                </div>
                <div className="mb-6">
                  <label className="block dark:text-slate-100 text-gray-700 text-sm font-bold mb-2 rounded-lg" htmlFor="password">
                    Message
                  </label>
                  <input className="shadow bg-white appearance-none rounded w-full py-2 px-3 text-gray-700 dark:text-slate-100 leading-tighy focus:outline-none focus:shadow-outline dark:bg-zinc-800" id="password" type="password" placeholder="#LetsCollabTwin" onChange={e => setConfirmPass(e.target.value)} required />
                </div>
                <div className=" flex items-center justify-between">
                  <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                    Submit
                  </button>
                  <div style={{textAlign: "right"}}>
                </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
        
    );
}