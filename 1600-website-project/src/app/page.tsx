"use client";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function Page() {
    return (
        <div className="homebackground">
            <div className="navbar">
                <Link href="/">Home</Link>
                <Link href="/news">News</Link>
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