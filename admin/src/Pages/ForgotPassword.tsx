import { Link } from "react-router-dom";
export default function ForgotPassword() {
  return <div className="rb-auth-layout"><div className="rb-auth-intro"><p className="rb-eyebrow">Rimberio Studio</p><h1>Account assistance.</h1><p>Keep your store and account secure.</p></div><div className="rb-auth-card rb-surface"><p className="rb-eyebrow">Administrator access</p><h2 className="text-3xl mt-3 mb-4">Need help signing in?</h2><p className="text-sm text-gray-600 mb-6">Use your configured administrator credentials. If you cannot sign in, contact the person who manages your Rimberio server. An automated administrator password reset is not available yet.</p><Link to="/login" className="rb-button w-full">Return to login</Link></div></div>;
}
