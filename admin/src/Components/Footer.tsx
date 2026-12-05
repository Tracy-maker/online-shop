import { Link } from "react-router-dom";
export default function Footer() {
  return <footer className="rb-admin-footer">
    <div className="rb-footer-inner">
      <div><p className="rb-footer-brand">Rimberio</p><p className="rb-eyebrow">Online Solution · Studio</p></div>
      <p>Timeless style. Thoughtful store management.</p>
      <nav aria-label="Footer" className="rb-footer-links"><Link to="/admin">Dashboard</Link><Link to="/listproduct">Products</Link><Link to="/ai-business">AI Analyst</Link></nav>
      <div className="rb-footer-rule"/><p className="text-xs">© {new Date().getFullYear()} Rimberio Online Solution. Authorized use only.</p>
      <p className="text-xs">Created and designed by <a href="https://www.linkedin.com/in/yingxin-zhang-ba1028212/" target="_blank" rel="noopener noreferrer" className="underline">Yingxin Zhang</a>.</p>
    </div>
  </footer>;
}
