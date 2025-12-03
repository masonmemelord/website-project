"use client";

import Link from "next/link";


export default function Page() {
    
    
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
            </div>

            <div style={{ textAlign: "center" }}>
                <h1 style={{ display: "inline-block", textAlign: "center", fontSize: "75px", paddingInline: "2.5%" }}>Welcome to Auditorials</h1>
            </div>
            <div style={{textAlign: "center"}}>
                <h1>Check out some of our new editorials!</h1>
                <h1 style={{textAlign: "center", fontSize: "50px", }}><br></br><br></br><br></br><br></br>Who are we?</h1>
                <h2>Auditorials is a blog-style website that is based around preserving, promoting and creating music, both new and old.</h2>
            </div>
            
            <div>
                <div className="footer">
                    <h2>Follow our Social Medias!</h2>
                    <a href="https://www.instagram.com/prod.marrgiela/" style={{ width: "125px", height: "100px", textAlign: "center" }}><img src="/images/instagram.png" />Instagram</a>
                    <a href="https://www.youtube.com/@Prod.Marrgiela" style={{ width: "100px", height: "100px", textAlign: "center" }}><img src="/images/YouTube.png" />Youtube</a>
                    <a href="X.com" style={{ width: "75px", height: "100px", textAlign: "center" }}><img src="/images/twitter.png" />Twitter</a>
                </div>
            </div>
        </div>
    );
}