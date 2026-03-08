import { login } from '@/app/actions/auth';
import './auth.css';

export default function Home() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Login</h2>
        <p>Welcome to Salon Luxe Admin Portal.</p>
        <form action={login} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required placeholder="Enter your email" />
          </div>
          <button type="submit" className="btn btn-primary btn-full">Sign In</button>
        </form>
      </div>
    </div>
  );
}
