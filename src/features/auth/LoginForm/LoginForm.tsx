import { ReactElement, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { loginUser } from '../../../api/auth.api';
import { useAuthStore } from '../../../store/auth.store';
import { emailValidation, passwordValidation } from '../../../utils/validation';
import { Button } from '../../../components/Button/Button';
import { FormGroup } from '../../../components/FormGroup/FormGroup';
import './LoginForm.css';

const loginSchema = z.object({
  email: emailValidation,
  password: passwordValidation,
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm = (): ReactElement => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      login(data.token, data.user);
      navigate('/dashboard', { replace: true });
    },
  });

  const onSubmit = (data: LoginFormData): void => {
    mutation.mutate(data);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {mutation.isError && (
        <div className="login-form__server-error" role="alert">
          <AlertCircle className="login-form__server-error-icon" size={16} />
          <span>{mutation.error?.message ?? 'Something went wrong. Please try again.'}</span>
        </div>
      )}

      <FormGroup label="Email address" error={errors.email?.message}>
        <div className="login-form__input-wrap">
          <Mail className="login-form__icon" size={16} />
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="admin@orqa.com"
            {...register('email')}
          />
        </div>
      </FormGroup>

      <FormGroup label="Password" error={errors.password?.message}>
        <div className="login-form__input-wrap">
          <Lock className="login-form__icon" size={16} />
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="••••••••"
            {...register('password')}
          />
          <button
            type="button"
            className="login-form__password-toggle"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </FormGroup>

      <Button
        type="submit"
        className="login-form__submit"
        isLoading={mutation.isPending}
        loadingText="Signing in..."
      >
        Sign in
      </Button>
    </form>
  );
};
