'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarCheck, Truck, UtensilsCrossed } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';

interface AuthSplitLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const highlights = [
  {
    icon: UtensilsCrossed,
    title: 'Curated Menu & Ordering',
    description: 'Explore authentic Somali & modern dishes with instant cart and checkout.',
  },
  {
    icon: CalendarCheck,
    title: 'Instant Table Reservations',
    description: 'Book tables for family dinners or corporate events in seconds.',
  },
  {
    icon: Truck,
    title: 'Live Order Tracking',
    description: 'Follow every order from kitchen preparation straight to your door.',
  },
];

export default function AuthSplitLayout({ title, subtitle, children }: AuthSplitLayoutProps) {
  const { settings } = useSettings();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        backgroundColor: 'var(--bg-base)',
        color: 'var(--text-primary)',
      }}
      className="auth-split-grid"
    >
      {/* Left Brand Showcase (Desktop 50%) */}
      <aside
        className="auth-split-left"
        style={{
          backgroundColor: 'var(--bg-deep)',
          borderRight: '1px solid var(--border)',
          padding: '48px clamp(32px, 5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-brand)',
                  fontSize: '22px',
                  fontWeight: '800',
                  color: '#FFFFFF',
                  lineHeight: 1,
                }}
              >
                B
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'var(--font-brand)',
                  fontSize: '21px',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  lineHeight: 1.1,
                }}
              >
                {settings.restaurantName || 'Barwaaqo Restaurant'}
              </span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: '700',
                  letterSpacing: '2.2px',
                  color: 'var(--accent)',
                  textTransform: 'uppercase',
                  marginTop: '3px',
                }}
              >
                Fine Dining & Hospitality
              </span>
            </div>
          </Link>

          <div style={{ marginTop: '56px', maxWidth: '460px' }}>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(30px, 3vw, 40px)',
                fontWeight: '700',
                lineHeight: 1.18,
                color: 'var(--text-primary)',
                marginBottom: '14px',
              }}
            >
              Authentic flavors, seamless dining.
            </h1>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
                marginBottom: '40px',
              }}
            >
              {settings.tagline || 'Modern Dining & Authentic Flavors'} — crafted for guests, staff, and kitchen operations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '3px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          Built by{' '}
          <a
            href="https://github.com/Abdalle13"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent)', fontWeight: '700', textDecoration: 'none' }}
          >
            Abdalle Hussein
          </a>
        </div>
      </aside>

      {/* Right Form Panel (50% on desktop, 100% on mobile) */}
      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '28px 20px 44px',
          minHeight: '100vh',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '440px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '28px',
          }}
        >
          <Link
            href="/"
            className="auth-mobile-brand"
            style={{
              fontFamily: 'var(--font-brand)',
              fontSize: '19px',
              fontWeight: '700',
              color: 'var(--accent)',
              textDecoration: 'none',
            }}
          >
            {settings.restaurantName || 'Barwaaqo Restaurant'}
          </Link>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--text-secondary)',
              fontSize: '13px',
              fontWeight: '600',
              textDecoration: 'none',
              marginLeft: 'auto',
            }}
          >
            <ArrowLeft size={15} /> Back to home
          </Link>
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: '440px',
            padding: 'clamp(28px, 4vw, 38px)',
            backgroundColor: 'var(--bg-surface)',
            borderRadius: '18px',
            border: '1px solid var(--border)',
          }}
        >
          <div style={{ marginBottom: '26px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '6px',
              }}
            >
              {title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5 }}>
              {subtitle}
            </p>
          </div>

          {children}
        </div>
      </main>

      <style>{`
        .auth-split-left {
          display: none !important;
        }
        .auth-mobile-brand {
          display: inline-block;
        }
        @media (min-width: 960px) {
          .auth-split-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .auth-split-left {
            display: flex !important;
          }
          .auth-mobile-brand {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
