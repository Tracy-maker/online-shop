import { Link } from "react-router-dom";
import brandVideo from "../../../frontend/src/Assets/main.mp4";
export default function Home() {
  return <section className="rb-admin-hero">
    <video src={brandVideo} autoPlay loop muted playsInline aria-hidden="true" className="rb-hero-video" />
    <div className="rb-hero-overlay" />
    <div className="rb-hero-copy"><p className="rb-eyebrow">Rimberio Online Solution</p><h1>Timeless &amp; Pure</h1><h2>Behind the Collection</h2><p>Manage products, orders and customer feedback in one thoughtful workspace.</p><Link to={localStorage.getItem("admin-token") ? "/admin" : "/login"} className="rb-button-secondary">Enter the Studio <span aria-hidden="true">→</span></Link></div>
  </section>;
}
