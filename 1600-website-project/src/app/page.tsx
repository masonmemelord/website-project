"use client";

import Link from "next/link";
import { useState } from "react";  // <-- add this
import { redirect } from "next/navigation";


export default function Page() {
    const [searchQuery, setSearchQuery] = useState("");

    // Optional: redirect to /news?q=searchQuery when pressing Enter
    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (searchQuery.trim() !== "") {
                redirect(`/news?q=${encodeURIComponent(searchQuery.trim())}`);
            }
        }
    };
    
    return (
        <div className="homebackground">
            <div className="navbar">
                <Link href="/">Home</Link>
                <Link href="/news">News</Link>
                <Link href="/sign-in">Sign In</Link>
                <Link href="/contact-us">Contact Us</Link>

                <audio controls>
                    <source src="/music/funk.mp3" type="audio/mpeg" />
                </audio>

                {/* Search Input */}
                <div style={{ marginLeft: "auto", marginTop: "-10px" }}>
                    <input
                        type="search"
                        placeholder="Search articles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                        className="p-1 rounded border border-gray-400 text-white"
                    />
                </div>
            </div>

            <div style={{ textAlign: "center" }}>
                <h1 style={{ display: "inline-block", textAlign: "center", fontSize: "75px", paddingInline: "5%" }}>Welcome to Auditorials</h1>
            </div>
            <div>
                <div className={"clearnavbar"}>
                    <h1>Check out some of our new editorials!</h1>
                    <div className="verticalnav">
                        <h1>Popular genres</h1>
                    </div>
                </div>

                <Link href={"/news"}><img></img></Link>
            </div>
            <div>
                <div className="footer">
                    <h2>Follow our Social Medias!</h2>
                    <a href="instagram.com" style={{ width: "125px", height: "100px", textAlign: "center" }}><img src="/images/instagram.png" />Instagram</a>
                    <a href="facebook.com" style={{ width: "125px", height: "60px", textAlign: "center" }}><img src="/images/YouTube.svg.png" />Youtube</a>
                    <a href="X.com" style={{ width: "75px", height: "100px", textAlign: "center" }}><img src="/images/twitter.png" />Twitter</a>
                </div>
            </div>
        </div>
    );
}