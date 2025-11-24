"use client";
import Link from "next/link";
import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import { redirect } from "next/navigation";

export default function Page() {
    return (
        <div>
            <div className="navbar">
                <Link href="/">Home</Link>
                <Link href="/news">News</Link>
                <Link href="/sign-in">Sign In</Link>
                <Link href="/contact-us">Contact Us</Link>
                <audio controls>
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
            
        </div>
    );
}
