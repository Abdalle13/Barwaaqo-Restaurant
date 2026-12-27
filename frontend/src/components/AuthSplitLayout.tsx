'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarCheck, Truck, UtensilsCrossed } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';
import BrandLogo from '@/components/BrandLogo';

interface AuthSplitLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const highlights = [
  {
    icon: UtensilsCrossed,
    title: 'Curated Menu & Ordering',
    description: 'Explore authentic Somali and modern dishes with instant cart and checkout.',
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
      {/* Left Brand Showcase (Desktop 50%, fits 100vh with no scroll) */}
      <aside
        className="auth-split-left"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0D0B09',
          color: '#FFFFFF',
          borderRight: '1px solid var(--border)',
          padding: '32px clamp(32px, 4vw, 56px)',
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
            <BrandLogo size={40} />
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

          <div style={{ marginTop: '36px', maxWidth: '460px' }}>
            <h1
              style={{
                fontFamily: 'var(--font-brand)',
                fontSize: 'clamp(28px, 3vw, 38px)',
                fontWeight: '700',
                lineHeight: 1.16,
                color: '#FFFFFF',
                marginBottom: '12px',
              }}
            >
              Authentic flavors, seamless dining.
            </h1>
            <p
              style={{
                fontSize: '14.5px',
                lineHeight: 1.6,
                color: 'rgba(255, 255, 255, 0.74)',
                marginBottom: '26px',
              }}
            >
              {settings.tagline || 'Modern Dining & Authentic Flavors'}. Built for effortless ordering, reservations, and kitchen operations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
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
                      <Icon size={16} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '13.5px', fontWeight: '700', color: '#FFFFFF', marginBottom: '2px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.65)', lineHeight: 1.45 }}>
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
            paddingTop: '18px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.6)',
          }}
        >
          <span>© {new Date().getFullYear()} {settings.restaurantName || 'Barwaaqo Restaurant'}</span>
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

      {/* Right Form Canvas (Clean Full-Height Surface, No Scroll on Desktop) */}
      <main
        className="auth-split-right"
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
            padding: '18px clamp(20px, 4vw, 44px)',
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
            padding: '8px clamp(20px, 4vw, 44px) 28px',
          }}
        >
          <div style={{ width: '100%', maxWidth: '420px' }}>
            <div style={{ marginBottom: '22px' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(24px, 2.8vw, 30px)',
                  fontWeight: '800',
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.4px',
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
            height: 100vh !important;
            overflow: hidden !important;
          }
          .auth-split-left {
            display: flex !important;
            height: 100vh !important;
          }
          .auth-split-right {
            height: 100vh !important;
            min-height: 0 !important;
            overflow-y: auto !important;
          }
          .auth-mobile-brand {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
