import { ReactElement } from 'react';
import { LoginForm } from '../features/auth/LoginForm/LoginForm';
import './LoginPage.css';

const LoginPage = (): ReactElement => (
  <div className="login-page">
    <header className="page-header">
      <h1 className="page-title">Welcome back</h1>
      <p className="page-subtitle">Sign in to your account to continue</p>
    </header>

    <LoginForm />

    <div className="login-page__hint">
      <span className="login-page__hint-label">Demo credentials</span>
      admin@orqa.com / Password123!
    </div>
  </div>
);

export default LoginPage;
