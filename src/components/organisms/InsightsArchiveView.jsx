'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { tokens } from '@/theme/tokens';
import { useIsMobile } from '@/hooks/useIsMobile';
import { SafeImage } from '@/components/atoms/SafeImage';
import { slugify } from '@/config/insightsData';

function formatDate(isoDate) {
  if (!isoDate) return null;
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts.map(Number);
  return `${months[month - 1]} ${day}, ${year}`;
}

export function InsightsArchiveView({ initialItems = [] }) {
  const isMobile = useIsMobile();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return initialItems;
    return initialItems.filter((item) => {
      const titleMatch = item.title?.toLowerCase().includes(q);
      const descMatch = item.description?.toLowerCase().includes(q);
      const tagMatch = item.tags?.some((t) => t.toLowerCase().includes(q));
      const locMatch = item.location?.toLowerCase().includes(q);
      return titleMatch || descMatch || tagMatch || locMatch;
    });
  }, [initialItems, searchQuery]);

  return (
    <div style={{ background: '#fafbfc', minHeight: '100dvh', paddingTop: isMobile ? 84 : 104 }}>
      {/* Hero Header */}
      <section
        style={{
          background: 'linear-gradient(180deg, #ffffff 0%, #f7f9fb 100%)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          padding: isMobile ? '36px 20px 40px' : '56px 24px 64px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          {/* Eyebrow */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 12px',
              borderRadius: 4,
              background: 'rgba(241, 106, 36, 0.08)',
              border: '1px solid rgba(241, 106, 36, 0.2)',
              marginBottom: 16,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#f16a24',
              }}
            />
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: tokens.primary,
                fontFamily: tokens.fonts.body,
              }}
            >
              Insights &amp; Impact
            </span>
          </div>

          <h1
            style={{
              fontFamily: tokens.fonts.display,
              fontSize: isMobile ? '30px' : 'clamp(36px, 4.2vw, 52px)',
              fontWeight: 800,
              color: tokens.onSurface,
              lineHeight: 1.15,
              letterSpacing: '-0.035em',
              margin: '0 0 16px 0',
            }}
          >
            Field Engagements &amp;{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #f16a24 0%, #ff8c42 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Impact
            </span>
          </h1>

          <p
            style={{
              fontSize: isMobile ? '15px' : '17px',
              color: tokens.secondary,
              lineHeight: 1.65,
              fontFamily: tokens.fonts.body,
              maxWidth: 680,
              margin: '0 auto 32px auto',
            }}
          >
            Highlights from government workshops, institutional partnerships, academic masterclasses, and AI governance convenings across India and beyond.
          </p>

          {/* Search Bar */}
          <search
            style={{
              display: 'block',
              maxWidth: 540,
              margin: '0 auto',
              position: 'relative',
            }}
          >
            <input
              type="search"
              name="q"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, institution, or location (e.g. IIPA, Himachal)..."
              aria-label="Search insights and engagements"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              style={{
                width: '100%',
                padding: isMobile ? '12px 16px 12px 42px' : '14px 20px 14px 46px',
                borderRadius: 14,
                border: '1.5px solid rgba(0,0,0,0.1)',
                background: '#ffffff',
                fontSize: '1rem',
                fontFamily: tokens.fonts.body,
                color: tokens.onSurface,
                outline: 'none',
                boxShadow: '0 4px 18px rgba(0,0,0,0.04)',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = tokens.primary;
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(241,106,36,0.12)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';
                e.currentTarget.style.boxShadow = '0 4px 18px rgba(0,0,0,0.04)';
              }}
            />
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8494a7"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: isMobile ? 14 : 16,
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
              }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </search>
        </div>
      </section>

      {/* Main Content Area */}
      <section
        style={{
          maxWidth: 1360,
          margin: '0 auto',
          padding: isMobile ? '28px 16px 64px' : '44px 32px 84px',
        }}
      >
        {/* Results Counter */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 24,
            fontSize: 13,
            color: '#718096',
            fontFamily: tokens.fonts.body,
            padding: '0 4px',
          }}
        >
          <span>
            Showing <strong>{filteredItems.length}</strong> {filteredItems.length === 1 ? 'engagement' : 'engagements'}
            {searchQuery.trim() && ` matching "${searchQuery.trim()}"`}
          </span>

          {searchQuery.trim() && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                background: 'none',
                border: 'none',
                color: tokens.primary,
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Clear search
            </button>
          )}
        </div>

        {/* Engagements Grid */}
        {filteredItems.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              borderRadius: 20,
              padding: '60px 24px',
              textAlign: 'center',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <p style={{ fontSize: 16, color: tokens.secondary, margin: '0 0 16px 0' }}>
              No engagements found matching your search.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              style={{
                padding: '9px 20px',
                borderRadius: 10,
                background: tokens.primary,
                color: '#ffffff',
                border: 'none',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(min(340px, 100%), 1fr))',
              gap: isMobile ? '20px' : '26px',
            }}
          >
            {filteredItems.map((item) => {
              const slug = item.slug || slugify(item.title);
              const targetUrl = `/insights/${slug}/`;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background: '#ffffff',
                    borderRadius: 20,
                    border: '1px solid rgba(0,0,0,0.08)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                  }}
                  whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.08)' }}
                >
                  {item.image && (
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16 / 10',
                        background: '#f4f6f8',
                        overflow: 'hidden',
                      }}
                    >
                      <Link
                        href={targetUrl}
                        style={{ display: 'block', width: '100%', height: '100%' }}
                        aria-label={`View ${item.title}`}
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                            display: 'block',
                          }}
                        />
                      </Link>
                    </div>
                  )}

                  <div
                    style={{
                      padding: isMobile ? '20px 18px' : '24px 22px',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                    }}
                  >
                    {/* Header meta */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        marginBottom: 12,
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '3px 9px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          background: '#edf2f7',
                          color: '#4a5568',
                          fontFamily: tokens.fonts.body,
                        }}
                      >
                        {item.location || 'Field Engagement'}
                      </span>

                      <span
                        style={{
                          fontSize: 11.5,
                          color: '#718096',
                          fontFamily: tokens.fonts.body,
                          flexShrink: 0,
                        }}
                      >
                        {formatDate(item.datePublished)}
                      </span>
                    </div>

                    {/* Title */}
                    <h2
                      style={{
                        fontFamily: tokens.fonts.display,
                        fontSize: '18px',
                        fontWeight: 700,
                        color: tokens.onSurface,
                        lineHeight: 1.3,
                        letterSpacing: '-0.02em',
                        margin: '0 0 8px 0',
                      }}
                    >
                      <Link
                        href={targetUrl}
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        {item.title}
                      </Link>
                    </h2>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '13.5px',
                        color: tokens.secondary,
                        lineHeight: 1.55,
                        fontFamily: tokens.fonts.body,
                        margin: '0 0 16px 0',
                        flex: 1,
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Action button */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        marginTop: 'auto',
                        paddingTop: 14,
                        borderTop: '1px solid rgba(0,0,0,0.06)',
                      }}
                    >
                      <Link
                        href={targetUrl}
                        style={{
                          flex: 1,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 6,
                          padding: '9px 14px',
                          borderRadius: 10,
                          background: '#191c1e',
                          color: '#ffffff',
                          fontSize: 12.5,
                          fontWeight: 700,
                          textDecoration: 'none',
                          fontFamily: tokens.fonts.display,
                        }}
                      >
                        <span>View Engagement</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
