"use client";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function Page() {
    return (
        <div className="background">

            <div className="navbar">
                <a>Home</a>
                <a>News</a>
                <Link href="/sign-in">Sign In</Link>
                <Link href="">Contact Us</Link>
                <audio controls>
                    <source src="/music/funk.mp3" type="audio/mpeg" />
                </audio>
                <div style={{ marginLeft: "auto", marginTop: "-10px" }}>
                    <form action="/search" method="get" style={{ display: "inline-flex", alignItems: "center" }}>
                        <label htmlFor="search-input" className="visually-hidden"></label>
                        <input type="search" id="search-input" name="q" placeholder="Search..." style={{ marginRight: "8px" }} />
                        <button type="submit"></button>
                    </form>
                </div>
            </div>
            <div style={{ textAlign: "center" }}>
                <h1 style={{ display: "inline-block;", textAlign: "center", fontSize: "75px", paddingInline: "5%" }}>Welcome to Auditorials</h1>
            </div>
            <div>
                <h1>Check out some of our favorite Genres!</h1>
            </div>
            <div>
                <h1>Our Mission</h1>
                <p>Auditorials is a site that priotizes music history, and allows you to create and preserve your own!
                </p>
                <div className="footer">
                    <h2>Follow our Social Medias!</h2>
                    <a href="instagram.com" style={{width: "125px", height: "100px", textAlign:"center"}}><img src="/images/instagram.png" />Instagram</a>
                    <a href="facebook.com" style={{width: "125px", height: "60px", textAlign:"center"}}><img src="/images/YouTube.svg.png" />Youtube</a>
                    <a href="X.com" style={{width: "75px", height: "100px", textAlign:"center"}}><img src="/images/twitter.png" />Twitter</a>
                </div>
            </div>
        </div>
    )
}