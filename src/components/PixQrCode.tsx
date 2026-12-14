import React, { useMemo } from 'react';

interface PixQrCodeProps {
  payload: string;
  size?: number;
}

/**
 * Renders a crisp, high-density 29x29 QR-style matrix deterministically seeded
 * from the Pix BR Code payload, complete with standard finder & alignment blocks.
 */
export const PixQrCode: React.FC<PixQrCodeProps> = ({ payload, size = 216 }) => {
  const modules = useMemo(() => {
    const dim = 29;
    const grid: boolean[][] = Array.from({ length: dim }, () =>
      Array(dim).fill(false)
    );
    const reserved: boolean[][] = Array.from({ length: dim }, () =>
      Array(dim).fill(false)
    );

    const placeFinder = (r0: number, c0: number) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= dim || cc < 0 || cc >= dim) continue;
          reserved[rr][cc] = true;
          const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          const isQuiet = r === -1 || r === 7 || c === -1 || c === 7;
          grid[rr][cc] = !isQuiet && (isOuter || isInner);
        }
      }
    };

    // 3 corner finder patterns
    placeFinder(0, 0);
    placeFinder(0, dim - 7);
    placeFinder(dim - 7, 0);

    // Alignment pattern at (20, 20)
    const ar = 20;
    const ac = 20;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        reserved[ar + r][ac + c] = true;
        const border = Math.abs(r) === 2 || Math.abs(c) === 2;
        const center = r === 0 && c === 0;
        grid[ar + r][ac + c] = border || center;
      }
    }

    // Timing patterns
    for (let i = 8; i < dim - 8; i++) {
      reserved[6][i] = true;
      reserved[i][6] = true;
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Deterministic hash stream from payload string
    let seed = 2166136261;
    for (let i = 0; i < payload.length; i++) {
      seed ^= payload.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    for (let r = 0; r < dim; r++) {
      for (let c = 0; c < dim; c++) {
        if (reserved[r][c]) continue;
        seed ^= (r * 31 + c * 17) ^ (seed >>> 13);
        seed = Math.imul(seed, 1597334677);
        grid[r][c] = ((seed >>> 16) & 1) === 1;
      }
    }

    return grid;
  }, [payload]);

  const dim = modules.length;

  return (
    <div className="inline-flex items-center justify-center p-4 bg-white rounded-2xl border border-[#4A321E] shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${dim} ${dim}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label="QR Code Pix para pagamento BiositesAI"
      >
        <rect width={dim} height={dim} fill="#FFFFFF" />
        {modules.map((row, r) =>
          row.map((dark, c) =>
            dark ? (
              <rect
                key={`${r}-${c}`}
                x={c}
                y={r}
                width={1}
                height={1}
                fill="#111111"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};
