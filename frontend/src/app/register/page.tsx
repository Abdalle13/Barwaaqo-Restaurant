'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import AuthSplitLayout from '@/components/AuthSplitLayout';
import { User, Mail, Lock, Phone, MapPin, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await api.post('/auth/register', {
        name,
        email: email.trim().toLowerCase(),
        phone,
        address,
        password,
      });

      if (res.data.success) {
        const { token, ...userData } = res.data.data;
        login(token, userData);
        router.push('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please verify details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Create Account"
      subtitle="Join Barwaaqo Restaurant to reserve tables, order dishes, and track deliveries."
    >
      {error && (
        <div
          style={{
            padding: '10px 14px',
            backgroundColor: 'rgba(248, 113, 113, 0.12)',
            border: '1px solid rgba(248, 113, 113, 0.3)',
            color: 'var(--danger)',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '600',
            marginBottom: '16px',
            textAlign: 'center',
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ marginBottom: '13px' }}>
          <label className="form-label" style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>
            Full Name *
          </label>
          <div style={{ position: 'relative' }}>
            <User
              size={16}
              color="var(--accent)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.8 }}
            />
            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-input"
              style={{
                paddingLeft: '42px',
                backgroundColor: 'var(--bg-base)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                borderRadius: '10px',
                height: '44px',
              }}
            />
          </div>
        </div>

        <div className="register-two-col" style={{ marginBottom: '13px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>
              Email Address *
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                color="var(--accent)"
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.8 }}
              />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-input"
                style={{
                  paddingLeft: '42px',
                  backgroundColor: 'var(--bg-base)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  borderRadius: '10px',
                  height: '44px',
                }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>
              Phone Number *
            </label>
            <div style={{ position: 'relative' }}>
              <Phone
                size={16}
                color="var(--accent)"
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.8 }}
              />
              <input
                type="text"
                placeholder="+252 61 000 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="form-input"
                style={{
                  paddingLeft: '42px',
                  backgroundColor: 'var(--bg-base)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  borderRadius: '10px',
                  height: '44px',
                }}
              />
            </div>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '13px' }}>
          <label className="form-label" style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>
            Default Delivery Address
          </label>
          <div style={{ position: 'relative' }}>
            <MapPin
              size={16}
              color="var(--accent)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.8 }}
            />
            <input
              type="text"
              placeholder="KM4, Hodan District, Mogadishu"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="form-input"
              style={{
                paddingLeft: '42px',
                backgroundColor: 'var(--bg-base)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                borderRadius: '10px',
                height: '44px',
              }}
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '18px' }}>
          <label className="form-label" style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>
            Password * (Minimum 6 characters)
          </label>
          <div style={{ position: 'relative' }}>
            <Lock
              size={16}
              color="var(--accent)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', opacity: 0.8 }}
            />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="form-input"
              style={{
                paddingLeft: '42px',
                paddingRight: '42px',
                backgroundColor: 'var(--bg-base)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                borderRadius: '10px',
                height: '44px',
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
              }}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          style={{
            width: '100%',
            height: '46px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'var(--accent)',
            color: '#FFFFFF',
            borderRadius: '10px',
            border: 'none',
            fontWeight: '700',
            fontSize: '15px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'opacity 0.2s',
          }}
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div
        style={{
          textAlign: 'center',
          marginTop: '18px',
          paddingTop: '16px',
          borderTop: '1px solid var(--border)',
          fontSize: '14px',
          color: 'var(--text-secondary)',
        }}
      >
        Already have an account?{' '}
        <Link href="/login" style={{ color: 'var(--accent)', fontWeight: '700', textDecoration: 'none' }}>
          Sign In
        </Link>
      </div>

      <style>{`
        .register-two-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 13px;
        }
        @media (min-width: 520px) {
          .register-two-col {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </AuthSplitLayout>
  );
}
