'use client';

import { useCallback } from 'react';
import { tokens } from '@/theme/tokens';

export function Section({
  id,
  sectionRefs,
  bg,
  children,
  className = '',
  style = {},
  ...rest
}) {
  const assignRef = useCallback(
    (el) => {
      if (sectionRefs?.current && id) {
        Object.assign(sectionRefs.current, { [id]: el });
      }
    },
    [id, sectionRefs]
  );
  return (
    <section
      ref={assignRef}
      id={id}
      className={`mobile-p-sm mobile-padding ${className}`.trim()}
      style={{
        background: bg || tokens.surface,
        scrollMarginTop: 68,
        ...style,
      }}
      {...rest}
    >
      {children}
    </section>
  );
}
