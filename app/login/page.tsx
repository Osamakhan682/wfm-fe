// app/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLoginUserMutation } from '../data/auth/login-user-mutation';
import { useAuthCredentials } from '../store/apps/auth';
import { authService } from '../utils/auth-utils';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { mutate: loginUser } = useLoginUserMutation();
  const { setCredentials } = useAuthCredentials();
  
  const handleLogin = async () => {
    try {
      loginUser({ email, password }, {
        onSuccess: ({data}) => {
          
          const { access_token } = data;
          authService.setToken({ jwt: access_token });

          // ✅ store auth credentials
          setCredentials({
            user: data.user,
            role: data.user.role,
            token: data.access_token
          });

          router.push('/dashboard');
        }
      });
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-xl mb-4">Login</h1>

      <input
        className="border p-2 mb-2 block"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 mb-2 block"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin} className="bg-black text-white p-2">
        Login
      </button>
    </div>
  );
}