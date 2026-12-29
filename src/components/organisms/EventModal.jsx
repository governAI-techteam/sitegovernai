'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SafeImage } from '@/components/atoms/SafeImage';
import { tokens } from '@/theme/tokens';
import { useIsMobile } from '@/hooks/useIsMobile';

const UNGA_PHOTOS = [
  {
    src: '/assets/img/unga/unga_1.webp',
    title: 'Official India Affiliate Session',
    caption: 'Diplomats, policymakers, technologists, and builders convened at the Royal Norwegian Embassy in New Delhi for the ITU & UNDP Digital@UNGA session.',
  },
  {
    src: '/assets/img/unga/unga_2.webp',
    title: 'AI for Inclusion: Access to Opportunity',
    caption: 'High-level dialogue exploring transitions from baseline AI connectivity to true human and institutional agency.',
  },
  {
    src: '/assets/img/unga/unga_3.webp',
    title: 'Multilateral Dialogue & Safety Standards',
    caption: 'Cross-border discussion on actionable AI governance, sovereign safety benchmarks, and verifiable compliance.',
  },
  {
    src: '/assets/img/unga/unga_4.webp',
    title: 'Cross-Border Ecosystem Exchange (🇮🇳🇳🇴)',
    caption: 'Strengthening collaborative technological partnerships between India, Norway, and global multilateral institutions.',
  },
  {
    src: '/assets/img/unga/unga_5.webp',
    title: 'Collaborative Leadership & Public Readiness',
    caption: 'GovernAI collaborating with Wasabi AI, the Royal Norwegian Embassy, Mosaika Impact, and Manus AI to advance institutional AI safety.',
  },
];

export function EventModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isMobile = useIsMobile();
  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  // Open modal on every site visit / page reload after preloader finishes
  useEffect(() => {
    // Listen for custom trigger to reopen on demand
    const handleReopen = () => setIsOpen(true);
    window.addEventListener('open-unga-modal', handleReopen);

    // Delay opening until the preloader completes (~2.2s)
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('open-unga-modal', handleReopen);
    };
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % UNGA_PHOTOS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + UNGA_PHOTOS.length) % UNGA_PHOTOS.length);
  }, []);

  // Manage focus, keyboard shortcuts, and scroll containment when modal is open
  useEffect(() => {
    if (!isOpen) return;
    previouslyFocusedRef.current = document.activeElement;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    // Keyboard 'Escape' dismiss, arrow navigation, and Tab focus containment
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Tab' && cardRef.current) {
        const focusables = cardRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocusedRef.current && typeof previouslyFocusedRef.current.focus === 'function') {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [isOpen, handleClose, nextSlide, prevSlide]);

  // Autoplay slide showcase
  useEffect(() => {
    if (!isOpen || isPaused) return;
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [isOpen, isPaused, nextSlide]);

  const handleScrollToMoments = () => {
    handleClose();
    const el = document.getElementById('insights');
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <>
      <AnimatePresence>
      {isOpen && (
        <div
          ref={backdropRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="unga-modal-title"
          aria-describedby="unga-modal-desc"
          onClick={(e) => {
            // Light-dismiss: click outside the modal card closes the dialog
            if (e.target === backdropRef.current) {
              handleClose();
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isMobile ? '12px' : '20px',
            background: 'rgba(10, 14, 22, 0.76)',
            backdropFilter: 'blur(14px) saturate(140%)',
            WebkitBackdropFilter: 'blur(14px) saturate(140%)',
            overflowY: 'auto',
            overscrollBehavior: 'contain',
          }}
        >
          <motion.div
            ref={cardRef}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 'min(760px, 94vw)',
              maxHeight: isMobile ? '94dvh' : '92dvh',
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              background: '#ffffff',
              borderRadius: isMobile ? 22 : 26,
              boxShadow: '0 32px 80px -15px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(241, 106, 36, 0.18)',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
            }}
          >
            {/* Top Accent Strip */}
            <div
              style={{
                height: 5,
                width: '100%',
                background: 'linear-gradient(90deg, #f16a24 0%, #ff8c42 50%, #f16a24 100%)',
                borderTopLeftRadius: isMobile ? 22 : 28,
                borderTopRightRadius: isMobile ? 22 : 28,
                flexShrink: 0,
              }}
            />

            {/* Close Button (✕) */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close event spotlight modal"
              style={{
                position: 'absolute',
                top: isMobile ? 12 : 14,
                right: isMobile ? 12 : 14,
                zIndex: 10,
                width: isMobile ? 34 : 36,
                height: isMobile ? 34 : 36,
                borderRadius: '50%',
                border: '1px solid rgba(0,0,0,0.08)',
                background: 'rgba(255, 255, 255, 0.96)',
                color: '#4a5568',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f7fafc';
                e.currentTarget.style.color = '#1a202c';
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.94)';
                e.currentTarget.style.color = '#4a5568';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Modal Body */}
            <div style={{ padding: isMobile ? '14px 14px 16px' : '18px 26px 20px' }}>
              {/* Eyebrow Badge — reserves right clearance so close button never overlaps */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: isMobile ? '4px 9px' : '4px 10px',
                  borderRadius: 4,
                  background: 'rgba(241, 106, 36, 0.08)',
                  border: '1px solid rgba(241, 106, 36, 0.24)',
                  marginBottom: isMobile ? 6 : 8,
                  maxWidth: 'calc(100% - 46px)',
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: '#f16a24',
                    boxShadow: '0 0 6px rgba(241, 106, 36, 0.6)',
                  }}
                />
                <span
                  style={{
                    fontSize: isMobile ? 10 : 11,
                    fontWeight: 700,
                    letterSpacing: isMobile ? '0.07em' : '0.1em',
                    textTransform: 'uppercase',
                    color: tokens.primary,
                    fontFamily: tokens.fonts.body,
                    lineHeight: 1.35,
                  }}
                >
                  Official Affiliate Session · ITU &amp; UNDP Digital@UNGA 🇮🇳🇳🇴
                </span>
              </div>

              {/* Title & Subheading */}
              <h2
                id="unga-modal-title"
                style={{
                  fontFamily: tokens.fonts.display,
                  fontSize: isMobile ? '17.5px' : 'clamp(20px, 2.2vw, 24px)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: tokens.onSurface,
                  margin: '0 0 3px 0',
                  lineHeight: 1.2,
                }}
              >
                ITU &amp; UNDP Digital@UNGA India Affiliate Session
              </h2>
              <div
                style={{
                  fontFamily: tokens.fonts.display,
                  fontSize: isMobile ? '12.5px' : '14.5px',
                  fontWeight: 700,
                  color: tokens.primary,
                  marginBottom: isMobile ? 6 : 8,
                  letterSpacing: '-0.01em',
                }}
              >
                AI for Inclusion: From Access to Opportunity
              </div>
              <p
                id="unga-modal-desc"
                style={{
                  fontSize: isMobile ? '12px' : '13.5px',
                  lineHeight: isMobile ? 1.48 : 1.55,
                  color: tokens.secondary,
                  margin: isMobile ? '0 0 10px 0' : '0 0 12px 0',
                  fontFamily: tokens.fonts.body,
                }}
              >
                GovernAI collaborated as a <strong>Supporting Partner</strong> alongside <strong>Wasabi AI</strong>, the <strong>Royal Norwegian Embassy in New Delhi</strong>, <strong>Mosaika Impact</strong>, and <strong>Manus AI</strong>. Hosted at the Royal Norwegian Embassy, the high-level convening brought together diplomats, policymakers, technologists, and builders to explore how we move from basic AI access to true human and institutional agency.
              </p>

              {/* Partner Logos Banner Card — Full Width, Big & Visible */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 14,
                  border: '1.5px solid rgba(241, 106, 36, 0.2)',
                  padding: isMobile ? '8px 8px 6px' : '9px 14px 9px',
                  marginBottom: isMobile ? 10 : 12,
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    marginBottom: isMobile ? 4 : 6,
                  }}
                >
                  <span style={{ width: 20, height: 1.5, background: 'rgba(241, 106, 36, 0.35)' }} />
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: tokens.primary,
                      fontFamily: tokens.fonts.body,
                    }}
                  >
                    Convened &amp; Supported By
                  </span>
                  <span style={{ width: 20, height: 1.5, background: 'rgba(241, 106, 36, 0.35)' }} />
                </div>

                {/* Banner image — fills the container width cleanly */}
                <div
                  style={{
                    width: '100%',
                    background: '#ffffff',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <SafeImage
                    src="/assets/img/unga/unga_partners.png"
                    alt="Convened and Supported by: Wasabi AI, Royal Norwegian Embassy in New Delhi, Mosaika Impact, Manus AI, GovernAI"
                    disableWebp
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: isMobile ? 52 : 'clamp(58px, 8dvh, 84px)',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                </div>
              </div>

              {/* Photo Showcase Carousel */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: '#0d1117',
                  marginBottom: isMobile ? 10 : 12,
                  boxShadow: '0 12px 32px -6px rgba(0,0,0,0.22)',
                }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {/* Photo Viewer */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: isMobile ? 'clamp(148px, 24dvh, 210px)' : 'clamp(170px, 28dvh, 250px)',
                    overflow: 'hidden',
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                      }}
                    >
                      <SafeImage
                        src={UNGA_PHOTOS[currentSlide].src}
                        alt={UNGA_PHOTOS[currentSlide].title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center 35%',
                          display: 'block',
                        }}
                      />
                      {/* Gradient overlay for text legibility */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to top, rgba(10,12,18,0.92) 0%, rgba(10,12,18,0.4) 45%, transparent 75%)',
                          pointerEvents: 'none',
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Counter Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      padding: '4px 10px',
                      borderRadius: 100,
                      background: 'rgba(0, 0, 0, 0.65)',
                      backdropFilter: 'blur(8px)',
                      color: '#ffffff',
                      fontSize: 11,
                      fontWeight: 700,
                      fontFamily: tokens.fonts.body,
                      letterSpacing: '0.04em',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      zIndex: 2,
                    }}
                  >
                    {currentSlide + 1} / {UNGA_PHOTOS.length}
                  </div>

                  {/* Prev Button — positioned above caption band so arrows never overlap slide title */}
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous event photo"
                    style={{
                      position: 'absolute',
                      left: 10,
                      top: isMobile ? '32%' : '44%',
                      transform: 'translateY(-50%)',
                      width: isMobile ? 30 : 34,
                      height: isMobile ? 30 : 34,
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.88)',
                      border: 'none',
                      color: '#1a202c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 3,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                      transition: 'transform 0.18s ease, background 0.18s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                      e.currentTarget.style.background = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.88)';
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>

                  {/* Next Button */}
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next event photo"
                    style={{
                      position: 'absolute',
                      right: 10,
                      top: isMobile ? '32%' : '44%',
                      transform: 'translateY(-50%)',
                      width: isMobile ? 30 : 34,
                      height: isMobile ? 30 : 34,
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.88)',
                      border: 'none',
                      color: '#1a202c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 3,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                      transition: 'transform 0.18s ease, background 0.18s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                      e.currentTarget.style.background = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.88)';
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>

                  {/* Slide Title & Caption Overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: isMobile ? '12px 14px' : '16px 20px',
                      zIndex: 2,
                      color: '#ffffff',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: tokens.fonts.display,
                        fontSize: isMobile ? '13px' : '15px',
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        marginBottom: 3,
                      }}
                    >
                      {UNGA_PHOTOS[currentSlide].title}
                    </div>
                    <div
                      style={{
                        fontSize: isMobile ? '11px' : '12.5px',
                        color: 'rgba(255, 255, 255, 0.85)',
                        lineHeight: 1.45,
                        fontFamily: tokens.fonts.body,
                      }}
                    >
                      {UNGA_PHOTOS[currentSlide].caption}
                    </div>
                  </div>
                </div>

                {/* Dot Indicators */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    padding: '8px 0',
                    background: '#121620',
                  }}
                >
                  {UNGA_PHOTOS.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      style={{
                        width: idx === currentSlide ? 20 : 6,
                        height: 6,
                        borderRadius: 100,
                        border: 'none',
                        background: idx === currentSlide ? '#f16a24' : 'rgba(255, 255, 255, 0.3)',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'all 0.25s ease',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  onClick={handleClose}
                  style={{
                    padding: isMobile ? '9px 16px' : '10px 20px',
                    borderRadius: 12,
                    border: '1px solid rgba(0,0,0,0.12)',
                    background: '#ffffff',
                    color: tokens.secondary,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: tokens.fonts.body,
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#f7fafc';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#ffffff';
                  }}
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleScrollToMoments}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: isMobile ? '9px 18px' : '10px 22px',
                    borderRadius: 12,
                    border: 'none',
                    background: 'linear-gradient(135deg, #f16a24 0%, #ff8c42 100%)',
                    color: '#ffffff',
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: tokens.fonts.display,
                    boxShadow: '0 6px 18px rgba(241, 106, 36, 0.32)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 24px rgba(241, 106, 36, 0.42)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 6px 18px rgba(241, 106, 36, 0.32)';
                  }}
                >
                  <span>Explore in Moments</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

  </>
  );
}
