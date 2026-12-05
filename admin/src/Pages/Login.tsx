import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="rb-auth-layout">
      <div className="rb-auth-intro"><p className="rb-eyebrow">Rimberio Studio</p><h1>Welcome back.</h1><p>A considered workspace for your collections, customers and business.</p></div>
      <div className="rb-auth-card rb-surface"><p className="rb-eyebrow">Administrator access</p><h2 className="text-3xl mt-3 mb-6">Log in</h2>
        <form onSubmit={async (event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          try {
            const response = await fetch('/api/admin/login', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({email: fields.get('email'), password: fields.get('password')}) });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message);
            localStorage.setItem('admin-token', data.token); window.location.href = '/admin';
          } catch (error) { alert(String(error)); }
        }}>
          <div className="mb-4">
            <label htmlFor="admin-email" className="block text-gray-700 font-medium">Email</label>
            <input
              id="admin-email" type="email" name="email" autoComplete="username" required
              className="rb-field w-full mt-2"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="admin-password" className="block text-gray-700 font-medium">Password</label>
            <input
              id="admin-password" type="password" name="password" autoComplete="current-password" required
              className="rb-field w-full mt-2"
              placeholder="Enter your password"
            />
          </div>
          <div className="text-right mb-4">
            <Link
              to="/forgot-password"
              className="text-gray-700 underline"
            >
              Need help signing in?
            </Link>
          </div>
          <button className="rb-button w-full">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
