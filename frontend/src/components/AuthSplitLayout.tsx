'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarCheck, ShieldCheck, Truck, UtensilsCrossed } from 'lucide-react';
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
    description: 'Reserve indoor, garden, or family tables in seconds.',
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
      className="auth-split-grid"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Left Brand Showcase (Desktop 50%) */}
      <aside
        className="auth-split-left"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0D0B09',
          color: '#FFFFFF',
          borderRight: '1px solid var(--border)',
          padding: '44px clamp(36px, 5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Subtle Editorial Backdrop */}
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80"
          alt="Barwaaqo Dining Room"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.22,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(10, 9, 8, 0.72)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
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
                  color: '#FFFFFF',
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
                Fine Dining &amp; Hospitality
              </span>
            </div>
          </Link>

          <div style={{ marginTop: '56px', maxWidth: '460px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11.5px',
                fontWeight: '700',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '14px',
              }}
            >
              <ShieldCheck size={14} /> Guest &amp; Staff Portal
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-brand)',
                fontSize: 'clamp(32px, 3.2vw, 42px)',
                fontWeight: '700',
                lineHeight: 1.16,
                color: '#FFFFFF',
                marginBottom: '14px',
              }}
            >
              Authentic flavors, seamless dining.
            </h1>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.74)',
                marginBottom: '38px',
              }}
            >
              {settings.tagline || 'Modern Dining & Authentic Flavors'} — built for effortless ordering, reservations, and kitchen operations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      padding: '14px 16px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '9px',
                        backgroundColor: 'rgba(224, 138, 101, 0.14)',
                        border: '1px solid rgba(224, 138, 101, 0.28)',
                        color: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF', marginBottom: '2px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.65)', lineHeight: 1.5 }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.6)',
          }}
        >
          <span>{settings.address || 'KM4 Maka Al-Mukarama Road, Mogadishu'}</span>
          <span>
            Built by{' '}
            <a
              href="https://github.com/Abdalle13"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent)', fontWeight: '700', textDecoration: 'none' }}
            >
              Abdalle Hussein
            </a>
          </span>
        </div>
      </aside>

      {/* Right Form Canvas (Clean Full-Height Surface, No Nested Card) */}
      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        {/* Top Utility Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '22px clamp(20px, 5vw, 48px)',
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
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-base)',
              color: 'var(--text-secondary)',
              fontSize: '13px',
              fontWeight: '600',
              textDecoration: 'none',
              marginLeft: 'auto',
            }}
          >
            <ArrowLeft size={14} /> Back to home
          </Link>
        </div>

        {/* Centered Clean Form Container */}
        <div
          style={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px clamp(20px, 5vw, 48px) 48px',
          }}
        >
          <div style={{ width: '100%', maxWidth: '410px' }}>
            <div style={{ marginBottom: '28px' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(26px, 3vw, 32px)',
                  fontWeight: '800',
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.4px',
                  marginBottom: '8px',
                }}
              >
                {title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.55 }}>
                {subtitle}
              </p>
            </div>

            {children}
          </div>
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
