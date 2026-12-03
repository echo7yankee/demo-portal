import { Navigate, useNavigate } from 'react-router';
import { currentUser, signOut } from '../auth/account';
import './WelcomePage.css';

export function WelcomePage() {
  const navigate = useNavigate();
  const user = currentUser();

  if (!user) {
    return <Navigate to="/signup" replace />;
  }

  function handleSignOut() {
    signOut();
    void navigate('/signup');
  }

  return (
    <div className="welcome-page">
      <header className="welcome-top-bar">
        <p className="welcome-product">Demo Portal</p>
        <button className="welcome-sign-out" type="button" onClick={handleSignOut}>
          Sign out
        </button>
      </header>
      <main className="welcome-content">
        <h1 className="welcome-heading">Welcome, {user.firstName}</h1>
        <p className="welcome-body">Your account is ready.</p>
      </main>
    </div>
  );
}
