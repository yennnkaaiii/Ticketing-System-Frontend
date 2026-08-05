import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LogIn } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import {
  loginUser,
  selectAuthInitialized,
  selectAuthStatus,
  selectIsAuthenticated,
} from '../features/auth/authSlice';
import { validateForm, isRequired, isEmail } from '../utils/validators';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const initialized = useSelector(selectAuthInitialized);
  const status = useSelector(selectAuthStatus);

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  if (initialized && isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || '/dashboard';
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form, {
      email: [isRequired, isEmail],
      password: [isRequired],
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      toast.success('Login berhasil');
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } else {
      toast.error(result.payload || 'Login gagal, periksa kembali kredensial Anda');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white">
            W
          </div>
          <h1 className="text-xl font-bold text-slate-800">Wahana Ticketing System</h1>
          <p className="mt-1 text-sm text-slate-500">Masuk untuk mengelola tiket bug &amp; feature request</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-6">
          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="nama@wahana.co.id"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            required
            autoComplete="username"
          />
          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
            required
            autoComplete="current-password"
          />

          <Button type="submit" className="w-full" loading={status === 'loading'} icon={LogIn}>
            Masuk
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} PT Wahana Solusi Sistem Indonesia
        </p>
      </div>
    </div>
  );
}
