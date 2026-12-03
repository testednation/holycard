import React from 'react';
import { BorderStyle, DividerStyle, EmblemStyle, Orientation } from '../types/card';
import { CardKeepsakeLayer } from './CardKeepsakeLayer';

interface FrameProps {
  style: BorderStyle;
  color: string;
  orientation: Orientation;
  borderSize?: number;
  borderInset?: number;
  customBorderImage?: string;
}

function getEdgeStops(start: number, end: number, step: number): number[] {
  const span = end - start;
  if (span < step) return [];
  const count = Math.max(1, Math.floor(span / step));
  const used = count * step;
  const offset = start + (span - used) / 2;
  const positions: number[] = [];
  for (let i = 0; i < count; i += 1) {
    positions.push(offset + i * step);
  }
  return positions;
}

export const CardBorderFrame: React.FC<FrameProps> = (props) => (
  <>
    <CardBorderSvg {...props} />
    <CardKeepsakeLayer accentColor={props.color} orientation={props.orientation} />
  </>
);

const CardBorderSvg: React.FC<FrameProps> = ({
  style,
  color,
  orientation,
  borderSize = 1,
  borderInset = 20,
  customBorderImage,
}) => {
  if (style === 'none') return null;

  const w = orientation === 'portrait' ? 816 : 1056;
  const h = orientation === 'portrait' ? 1056 : 816;
  const s = Math.max(0.5, Math.min(2.5, borderSize));
  const inset = Math.max(8, Math.min(44, borderInset));

  if (style === 'custom_upload') {
    if (!customBorderImage) return null;
    const imgOpacity = Math.max(0.25, Math.min(1, 0.35 + s * 0.45));
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          top: `${inset}px`,
          right: `${inset}px`,
          bottom: `${inset}px`,
          left: `${inset}px`,
          opacity: imgOpacity,
        }}
      >
        <img
          src={customBorderImage}
          alt=""
          className="h-full w-full object-fill select-none"
        />
      </div>
    );
  }

  if (style === 'hairline') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.1 * s}
          strokeOpacity="0.72"
        />
      </svg>
    );
  }

  if (style === 'vilna_double') {
    const gap = 7 * s;
    const sq = 14 * s;
    const innerSq = 6 * s;
    const innerOff = (sq - innerSq) / 2;
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={2.5 * s}
          strokeOpacity="0.88"
        />
        <rect
          x={inset + gap}
          y={inset + gap}
          width={w - (inset + gap) * 2}
          height={h - (inset + gap) * 2}
          stroke={color}
          strokeWidth={0.9 * s}
          strokeOpacity="0.65"
        />
        {[
          [inset, inset],
          [w - inset - sq, inset],
          [inset, h - inset - sq],
          [w - inset - sq, h - inset - sq],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <rect
              x={cx}
              y={cy}
              width={sq}
              height={sq}
              stroke={color}
              strokeWidth={1.2 * s}
              fill="none"
            />
            <rect
              x={cx + innerOff}
              y={cy + innerOff}
              width={innerSq}
              height={innerSq}
              fill={color}
              fillOpacity="0.8"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (style === 'jerusalem_arch') {
    const archPeakY = inset;
    const archSpringY = inset + 52 * Math.min(1.5, Math.max(0.75, s));
    const leftX = inset;
    const rightX = w - inset;
    const midX = w / 2;
    const gap = 7 * s;
    const diamondR = 5 * s;

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d={`M ${leftX} ${h - inset} L ${leftX} ${archSpringY} Q ${leftX} ${archPeakY + 12 * s}, ${midX - 110} ${archPeakY + 12 * s} Q ${midX - 38} ${archPeakY + 10 * s}, ${midX} ${archPeakY} Q ${midX + 38} ${archPeakY + 10 * s}, ${midX + 110} ${archPeakY + 12 * s} Q ${rightX} ${archPeakY + 12 * s}, ${rightX} ${archSpringY} L ${rightX} ${h - inset} Z`}
          stroke={color}
          strokeWidth={1.8 * s}
          strokeOpacity="0.86"
        />
        <path
          d={`M ${leftX + gap} ${h - inset - gap} L ${leftX + gap} ${archSpringY + 4} Q ${leftX + gap} ${archPeakY + 12 * s + gap}, ${midX - 106} ${archPeakY + 12 * s + gap} Q ${midX - 36} ${archPeakY + 10 * s + gap}, ${midX} ${archPeakY + gap} Q ${midX + 36} ${archPeakY + 10 * s + gap}, ${midX + 106} ${archPeakY + 12 * s + gap} Q ${rightX - gap} ${archPeakY + 12 * s + gap}, ${rightX - gap} ${archSpringY + 4} L ${rightX - gap} ${h - inset - gap} Z`}
          stroke={color}
          strokeWidth={0.85 * s}
          strokeOpacity="0.58"
        />
        <polygon
          points={`${midX},${archPeakY + gap + 4 * s} ${midX + diamondR},${archPeakY + gap + 4 * s + diamondR} ${midX},${archPeakY + gap + 4 * s + diamondR * 2} ${midX - diamondR},${archPeakY + gap + 4 * s + diamondR}`}
          fill={color}
          fillOpacity="0.82"
        />
        <circle
          cx={leftX + gap + 8 * s}
          cy={h - inset - gap - 8 * s}
          r={3 * s}
          stroke={color}
          strokeWidth={1 * s}
          strokeOpacity="0.72"
        />
        <circle
          cx={rightX - gap - 8 * s}
          cy={h - inset - gap - 8 * s}
          r={3 * s}
          stroke={color}
          strokeWidth={1 * s}
          strokeOpacity="0.72"
        />
      </svg>
    );
  }

  if (style === 'geometric') {
    const gap = 9 * s;
    const inner = inset + gap;
    const midDiamond = 4.5 * s;
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.5 * s}
          strokeOpacity="0.84"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          stroke={color}
          strokeWidth={0.85 * s}
          strokeOpacity="0.58"
        />
        {[
          { x: inner, y: inner, sx: 1, sy: 1 },
          { x: w - inner, y: inner, sx: -1, sy: 1 },
          { x: inner, y: h - inner, sx: 1, sy: -1 },
          { x: w - inner, y: h - inner, sx: -1, sy: -1 },
        ].map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.sx * s}, ${c.sy * s})`}>
            <path d="M 0 24 L 12 12 L 24 0" stroke={color} strokeWidth="1.15" strokeOpacity="0.82" />
            <path d="M 0 16 L 16 0" stroke={color} strokeWidth="0.8" strokeOpacity="0.6" />
            <polygon points="8,8 12,4 16,8 12,12" fill={color} fillOpacity="0.78" />
          </g>
        ))}
        <polygon
          points={`${w / 2},${inset - midDiamond} ${w / 2 + midDiamond * 1.1},${inset} ${w / 2},${inset + midDiamond} ${w / 2 - midDiamond * 1.1},${inset}`}
          fill={color}
          fillOpacity="0.82"
        />
        <polygon
          points={`${w / 2},${h - inset - midDiamond} ${w / 2 + midDiamond * 1.1},${h - inset} ${w / 2},${h - inset + midDiamond} ${w / 2 - midDiamond * 1.1},${h - inset}`}
          fill={color}
          fillOpacity="0.82"
        />
      </svg>
    );
  }

  if (style === 'baroque_scroll') {
    const gap = 8 * s;
    const inner = inset + gap;
    const cOff = inset + 3 * s;
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        {/* Outer double molding */}
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.8 * s}
          strokeOpacity="0.86"
        />
        <rect
          x={inset + 3.5 * s}
          y={inset + 3.5 * s}
          width={w - (inset + 3.5 * s) * 2}
          height={h - (inset + 3.5 * s) * 2}
          stroke={color}
          strokeWidth={0.65 * s}
          strokeOpacity="0.52"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          stroke={color}
          strokeWidth={0.95 * s}
          strokeOpacity="0.7"
        />

        {/* Ornate Baroque Ketubah Corner Cartouches */}
        {[
          { x: cOff, y: cOff, sx: 1, sy: 1 },
          { x: w - cOff, y: cOff, sx: -1, sy: 1 },
          { x: cOff, y: h - cOff, sx: 1, sy: -1 },
          { x: w - cOff, y: h - cOff, sx: -1, sy: -1 },
        ].map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.sx * s}, ${c.sy * s})`}>
            {/* Primary S-scroll acanthus volutes */}
            <path
              d="M 2 56 C 2 34, 8 22, 20 14 C 30 7, 42 2, 56 2"
              stroke={color}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeOpacity="0.9"
            />
            <path
              d="M 8 48 C 12 36, 10 26, 20 20 C 26 10, 36 12, 48 8"
              stroke={color}
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeOpacity="0.82"
            />
            {/* Curled spiral tendrils */}
            <path
              d="M 18 32 C 24 32, 26 26, 22 22 C 26 26, 32 24, 32 18"
              stroke={color}
              strokeWidth="1"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path
              d="M 4 36 C 11 36, 13 30, 8 27 M 36 4 C 36 11, 30 13, 27 8"
              stroke={color}
              strokeWidth="0.95"
              strokeLinecap="round"
              strokeOpacity="0.78"
            />
            {/* Diagonal floral finial */}
            <path
              d="M 10 10 L 26 26 M 15 21 Q 21 21 21 15"
              stroke={color}
              strokeWidth="0.95"
              strokeOpacity="0.75"
            />
            <circle cx="13" cy="13" r="3" stroke={color} strokeWidth="1" fill="none" />
            <circle cx="13" cy="13" r="1.3" fill={color} fillOpacity="0.9" />
            <circle cx="42" cy="11" r="1.5" fill={color} fillOpacity="0.75" />
            <circle cx="11" cy="42" r="1.5" fill={color} fillOpacity="0.75" />
          </g>
        ))}

        {/* Top & Bottom Cardinal Scroll Crests */}
        {[
          { x: w / 2, y: inset + 4 * s, sy: 1 },
          { x: w / 2, y: h - inset - 4 * s, sy: -1 },
        ].map((m, idx) => (
          <g key={`tb-${idx}`} transform={`translate(${m.x}, ${m.y}) scale(${s}, ${m.sy * s})`}>
            <path
              d="M -42 0 C -30 -5, -18 -5, -8 0 C -18 5, -30 5, -42 0 Z M 42 0 C 30 -5, 18 -5, 8 0 C 18 5, 30 5, 42 0 Z"
              stroke={color}
              strokeWidth="0.95"
              strokeOpacity="0.8"
            />
            <polygon points="0,-5 6,0 0,5 -6,0" fill={color} fillOpacity="0.85" />
            <circle cx="-26" cy="0" r="1.3" fill={color} fillOpacity="0.8" />
            <circle cx="26" cy="0" r="1.3" fill={color} fillOpacity="0.8" />
          </g>
        ))}

        {/* Left & Right Cardinal Scroll Crests */}
        {[
          { x: inset + 4 * s, y: h / 2, sx: 1 },
          { x: w - inset - 4 * s, y: h / 2, sx: -1 },
        ].map((m, idx) => (
          <g key={`lr-${idx}`} transform={`translate(${m.x}, ${m.y}) scale(${m.sx * s}, ${s})`}>
            <path
              d="M 0 -36 C -4 -24, -4 -14, 0 -7 C 4 -14, 4 -24, 0 -36 Z M 0 36 C -4 24, -4 14, 0 7 C 4 14, 4 24, 0 36 Z"
              stroke={color}
              strokeWidth="0.95"
              strokeOpacity="0.78"
            />
            <polygon points="-4.5,0 0,-5.5 4.5,0 0,5.5" fill={color} fillOpacity="0.85" />
          </g>
        ))}
      </svg>
    );
  }

  if (style === 'pomegranate_vine') {
    const gap = 9 * s;
    const inner = inset + gap;
    const cornerClear = 62 * s;
    const topStops = getEdgeStops(inset + cornerClear, w - inset - cornerClear, 48 * s);
    const sideStops = getEdgeStops(inset + cornerClear, h - inset - cornerClear, 52 * s);
    const midBand = inset + gap / 2;

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.45 * s}
          strokeOpacity="0.85"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          stroke={color}
          strokeWidth={0.85 * s}
          strokeOpacity="0.58"
        />

        {/* Repeating Vine Leaves Along Top & Bottom */}
        {topStops.map((x, idx) => (
          <React.Fragment key={`pv-tb-${idx}`}>
            <g transform={`translate(${x + 24 * s}, ${midBand}) scale(${s})`}>
              <path
                d="M -18 0 Q -9 -4 0 0 Q 9 4 18 0"
                stroke={color}
                strokeWidth="0.85"
                strokeOpacity="0.65"
              />
              <path
                d="M -8 -1 Q -4 -5 0 -1 Q -4 1 -8 -1 Z M 8 1 Q 4 5 0 1 Q 4 -1 8 1 Z"
                fill={color}
                fillOpacity="0.65"
              />
              <circle cx="0" cy="0" r="1.4" fill={color} fillOpacity="0.85" />
            </g>
            <g transform={`translate(${x + 24 * s}, ${h - midBand}) scale(${s}, ${-s})`}>
              <path
                d="M -18 0 Q -9 -4 0 0 Q 9 4 18 0"
                stroke={color}
                strokeWidth="0.85"
                strokeOpacity="0.65"
              />
              <path
                d="M -8 -1 Q -4 -5 0 -1 Q -4 1 -8 -1 Z M 8 1 Q 4 5 0 1 Q 4 -1 8 1 Z"
                fill={color}
                fillOpacity="0.65"
              />
              <circle cx="0" cy="0" r="1.4" fill={color} fillOpacity="0.85" />
            </g>
          </React.Fragment>
        ))}

        {/* Repeating Vine Leaves Along Left & Right */}
        {sideStops.map((y, idx) => (
          <React.Fragment key={`pv-lr-${idx}`}>
            <g transform={`translate(${midBand}, ${y + 26 * s}) rotate(90) scale(${s})`}>
              <path
                d="M -18 0 Q -9 -4 0 0 Q 9 4 18 0"
                stroke={color}
                strokeWidth="0.85"
                strokeOpacity="0.65"
              />
              <path
                d="M -8 -1 Q -4 -5 0 -1 Q -4 1 -8 -1 Z M 8 1 Q 4 5 0 1 Q 4 -1 8 1 Z"
                fill={color}
                fillOpacity="0.65"
              />
              <circle cx="0" cy="0" r="1.4" fill={color} fillOpacity="0.85" />
            </g>
            <g transform={`translate(${w - midBand}, ${y + 26 * s}) rotate(-90) scale(${s})`}>
              <path
                d="M -18 0 Q -9 -4 0 0 Q 9 4 18 0"
                stroke={color}
                strokeWidth="0.85"
                strokeOpacity="0.65"
              />
              <path
                d="M -8 -1 Q -4 -5 0 -1 Q -4 1 -8 -1 Z M 8 1 Q 4 5 0 1 Q 4 -1 8 1 Z"
                fill={color}
                fillOpacity="0.65"
              />
              <circle cx="0" cy="0" r="1.4" fill={color} fillOpacity="0.85" />
            </g>
          </React.Fragment>
        ))}

        {/* Corner Crowned Pomegranate Medallions */}
        {[
          { x: inset + 3 * s, y: inset + 3 * s, sx: 1, sy: 1 },
          { x: w - inset - 3 * s, y: inset + 3 * s, sx: -1, sy: 1 },
          { x: inset + 3 * s, y: h - inset - 3 * s, sx: 1, sy: -1 },
          { x: w - inset - 3 * s, y: h - inset - 3 * s, sx: -1, sy: -1 },
        ].map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.sx * s}, ${c.sy * s})`}>
            {/* Pomegranate body & crown */}
            <circle cx="15" cy="15" r="7.2" stroke={color} strokeWidth="1.25" fill="none" />
            <path
              d="M 19 20 L 23 23 L 22 19 L 25 20 L 21 16"
              stroke={color}
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="1.4" fill={color} fillOpacity="0.8" />
            <circle cx="17" cy="16" r="1" fill={color} fillOpacity="0.65" />
            {/* Sweeping botanical stems & leaves */}
            <path
              d="M 18 8 C 28 3, 40 3, 52 6 M 8 18 C 3 28, 3 40, 6 52"
              stroke={color}
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path
              d="M 28 5 Q 33 1 38 6 Q 33 9 28 5 Z M 5 28 Q 1 33 6 38 Q 9 33 5 28 Z"
              stroke={color}
              strokeWidth="0.95"
              fill={color}
              fillOpacity="0.22"
            />
            <path
              d="M 40 4 Q 44 9 49 6 M 4 40 Q 9 44 6 49"
              stroke={color}
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (style === 'sephardic_mosaic') {
    const band = 11 * s;
    const inner = inset + band;
    const mid = inset + band / 2;
    const starStep = 22 * s;
    const topStops = getEdgeStops(inset + 26 * s, w - inset - 26 * s, starStep);
    const sideStops = getEdgeStops(inset + 26 * s, h - inset - 26 * s, starStep);

    const renderEightStar = (cx: number, cy: number, r: number, key: string) => (
      <g key={key} transform={`translate(${cx}, ${cy})`}>
        <rect
          x={-r}
          y={-r}
          width={r * 2}
          height={r * 2}
          stroke={color}
          strokeWidth={0.95 * s}
          strokeOpacity="0.88"
        />
        <rect
          x={-r}
          y={-r}
          width={r * 2}
          height={r * 2}
          transform="rotate(45)"
          stroke={color}
          strokeWidth={0.95 * s}
          strokeOpacity="0.88"
        />
        <circle cx="0" cy="0" r={r * 0.36} fill={color} fillOpacity="0.85" />
      </g>
    );

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.5 * s}
          strokeOpacity="0.88"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          stroke={color}
          strokeWidth={1.0 * s}
          strokeOpacity="0.72"
        />

        {/* Interlaced Andalusian Diamond Chain Along Top & Bottom */}
        {topStops.map((x, idx) => {
          const cx = x + starStep / 2;
          const rx = starStep / 2;
          const ry = band * 0.38;
          return (
            <React.Fragment key={`sm-tb-${idx}`}>
              <polygon
                points={`${cx},${mid - ry} ${cx + rx},${mid} ${cx},${mid + ry} ${cx - rx},${mid}`}
                stroke={color}
                strokeWidth={0.85 * s}
                strokeOpacity="0.75"
              />
              <circle cx={cx} cy={mid} r={1.3 * s} fill={color} fillOpacity="0.78" />
              <polygon
                points={`${cx},${h - mid - ry} ${cx + rx},${h - mid} ${cx},${h - mid + ry} ${cx - rx},${h - mid}`}
                stroke={color}
                strokeWidth={0.85 * s}
                strokeOpacity="0.75"
              />
              <circle cx={cx} cy={h - mid} r={1.3 * s} fill={color} fillOpacity="0.78" />
            </React.Fragment>
          );
        })}

        {/* Interlaced Andalusian Diamond Chain Along Left & Right */}
        {sideStops.map((y, idx) => {
          const cy = y + starStep / 2;
          const ry = starStep / 2;
          const rx = band * 0.38;
          return (
            <React.Fragment key={`sm-lr-${idx}`}>
              <polygon
                points={`${mid},${cy - ry} ${mid + rx},${cy} ${mid},${cy + ry} ${mid - rx},${cy}`}
                stroke={color}
                strokeWidth={0.85 * s}
                strokeOpacity="0.75"
              />
              <circle cx={mid} cy={cy} r={1.3 * s} fill={color} fillOpacity="0.78" />
              <polygon
                points={`${w - mid},${cy - ry} ${w - mid + rx},${cy} ${w - mid},${cy + ry} ${w - mid - rx},${cy}`}
                stroke={color}
                strokeWidth={0.85 * s}
                strokeOpacity="0.75"
              />
              <circle cx={w - mid} cy={cy} r={1.3 * s} fill={color} fillOpacity="0.78" />
            </React.Fragment>
          );
        })}

        {/* Four Corner 8-Pointed Sephardic Stars */}
        {renderEightStar(inset + 12 * s, inset + 12 * s, 8.2 * s, 'star-tl')}
        {renderEightStar(w - inset - 12 * s, inset + 12 * s, 8.2 * s, 'star-tr')}
        {renderEightStar(inset + 12 * s, h - inset - 12 * s, 8.2 * s, 'star-bl')}
        {renderEightStar(w - inset - 12 * s, h - inset - 12 * s, 8.2 * s, 'star-br')}
      </svg>
    );
  }

  if (style === 'art_deco_gilded') {
    const step1 = 22 * s;
    const step2 = 10 * s;
    const g1 = 5 * s;
    const g2 = 10 * s;

    const decoPath = (off: number, notch: number) => {
      const l = inset + off;
      const r = w - inset - off;
      const t = inset + off;
      const b = h - inset - off;
      const n = Math.max(4, notch);
      return [
        `M ${l + n} ${t}`,
        `L ${r - n} ${t}`,
        `L ${r - n} ${t + n * 0.45}`,
        `L ${r - n * 0.45} ${t + n * 0.45}`,
        `L ${r - n * 0.45} ${t + n}`,
        `L ${r} ${t + n}`,
        `L ${r} ${b - n}`,
        `L ${r - n * 0.45} ${b - n}`,
        `L ${r - n * 0.45} ${b - n * 0.45}`,
        `L ${r - n} ${b - n * 0.45}`,
        `L ${r - n} ${b}`,
        `L ${l + n} ${b}`,
        `L ${l + n} ${b - n * 0.45}`,
        `L ${l + n * 0.45} ${b - n * 0.45}`,
        `L ${l + n * 0.45} ${b - n}`,
        `L ${l} ${b - n}`,
        `L ${l} ${t + n}`,
        `L ${l + n * 0.45} ${t + n}`,
        `L ${l + n * 0.45} ${t + n * 0.45}`,
        `L ${l + n} ${t + n * 0.45}`,
        'Z',
      ].join(' ');
    };

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d={decoPath(0, step1)}
          stroke={color}
          strokeWidth={1.9 * s}
          strokeOpacity="0.88"
        />
        <path
          d={decoPath(g1, step1 - 3 * s)}
          stroke={color}
          strokeWidth={0.9 * s}
          strokeOpacity="0.62"
        />
        <rect
          x={inset + g2}
          y={inset + g2}
          width={w - (inset + g2) * 2}
          height={h - (inset + g2) * 2}
          stroke={color}
          strokeWidth={0.85 * s}
          strokeOpacity="0.52"
        />

        {/* Radiating Corner Sunburst Fans */}
        {[
          { x: inset + g2, y: inset + g2, sx: 1, sy: 1 },
          { x: w - inset - g2, y: inset + g2, sx: -1, sy: 1 },
          { x: inset + g2, y: h - inset - g2, sx: 1, sy: -1 },
          { x: w - inset - g2, y: h - inset - g2, sx: -1, sy: -1 },
        ].map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.sx * s}, ${c.sy * s})`}>
            {[15, 30, 45, 60, 75].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1="0"
                  y1="0"
                  x2={Math.cos(rad) * 24}
                  y2={Math.sin(rad) * 24}
                  stroke={color}
                  strokeWidth="0.95"
                  strokeOpacity="0.78"
                />
              );
            })}
            <path d="M 14 0 A 14 14 0 0 1 0 14" stroke={color} strokeWidth="1" strokeOpacity="0.85" />
            <path d="M 24 0 A 24 24 0 0 1 0 24" stroke={color} strokeWidth="0.85" strokeOpacity="0.65" />
          </g>
        ))}

        {/* Top & Bottom Art Deco Chevron Keystones */}
        {[
          { x: w / 2, y: inset + g1 / 2 },
          { x: w / 2, y: h - inset - g1 / 2 },
        ].map((m, idx) => (
          <g key={`ad-${idx}`} transform={`translate(${m.x}, ${m.y}) scale(${s})`}>
            <polygon
              points={`0,${-step2 * 0.45} ${step2 * 2.2},0 0,${step2 * 0.45} ${-step2 * 2.2},0`}
              stroke={color}
              strokeWidth="1.05"
              fill={color}
              fillOpacity="0.14"
            />
            <polygon points="0,-3 7,0 0,3 -7,0" fill={color} fillOpacity="0.88" />
          </g>
        ))}
      </svg>
    );
  }

  if (style === 'greek_meander') {
    const band = 12 * s;
    const inner = inset + band;
    const unit = 16 * s;
    const topStops = getEdgeStops(inner + 4 * s, w - inner - 4 * s, unit);
    const sideStops = getEdgeStops(inner + 4 * s, h - inner - 4 * s, unit);

    // Classic Greek key spiral unit normalized to 16×10
    const keyUnit = 'M 0 10 L 0 2 L 12 2 L 12 8 L 5 8 L 5 5 L 9 5 M 12 10 L 16 10';

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        {/* Outer & inner frieze boundary rails */}
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.35 * s}
          strokeOpacity="0.88"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          stroke={color}
          strokeWidth={1.15 * s}
          strokeOpacity="0.8"
        />

        {/* Top & Bottom Meander Key Bands */}
        {topStops.map((x, idx) => (
          <React.Fragment key={`gm-tb-${idx}`}>
            <g transform={`translate(${x}, ${inset + 1 * s}) scale(${s})`}>
              <path d={keyUnit} stroke={color} strokeWidth="1.1" strokeOpacity="0.82" />
            </g>
            <g transform={`translate(${x}, ${h - inset - 1 * s}) scale(${s}, ${-s})`}>
              <path d={keyUnit} stroke={color} strokeWidth="1.1" strokeOpacity="0.82" />
            </g>
          </React.Fragment>
        ))}

        {/* Left & Right Meander Key Bands */}
        {sideStops.map((y, idx) => (
          <React.Fragment key={`gm-lr-${idx}`}>
            <g transform={`translate(${inset + 11 * s}, ${y}) rotate(90) scale(${s})`}>
              <path d={keyUnit} stroke={color} strokeWidth="1.1" strokeOpacity="0.82" />
            </g>
            <g transform={`translate(${w - inset - 11 * s}, ${y}) rotate(90) scale(${s}, ${-s})`}>
              <path d={keyUnit} stroke={color} strokeWidth="1.1" strokeOpacity="0.82" />
            </g>
          </React.Fragment>
        ))}

        {/* Corner Labyrinth Anchor Blocks */}
        {[
          [inset, inset],
          [w - inner, inset],
          [inset, h - inner],
          [w - inner, h - inner],
        ].map(([cx, cy], idx) => (
          <g key={`gm-c-${idx}`}>
            <rect
              x={cx}
              y={cy}
              width={band}
              height={band}
              stroke={color}
              strokeWidth={1.25 * s}
              strokeOpacity="0.9"
            />
            <rect
              x={cx + band * 0.28}
              y={cy + band * 0.28}
              width={band * 0.44}
              height={band * 0.44}
              fill={color}
              fillOpacity="0.82"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (style === 'braided_rope') {
    const band = 11 * s;
    const inner = inset + band;
    const mid = inset + band / 2;
    const unit = 20 * s;
    const topStops = getEdgeStops(inner + 4 * s, w - inner - 4 * s, unit);
    const sideStops = getEdgeStops(inner + 4 * s, h - inner - 4 * s, unit);

    // Guilloché twin-strand intertwined twist unit (20 wide, centered at y=0, amplitude +-3.4)
    const renderTwist = (key: string, transform: string) => (
      <g key={key} transform={transform}>
        <path
          d="M 0 -3.2 C 5 -3.2, 5 3.2, 10 3.2 C 15 3.2, 15 -3.2, 20 -3.2"
          stroke={color}
          strokeWidth="1.2"
          strokeOpacity="0.86"
        />
        <path
          d="M 0 3.2 C 5 3.2, 5 -3.2, 10 -3.2 C 15 -3.2, 15 3.2, 20 3.2"
          stroke={color}
          strokeWidth="1.2"
          strokeOpacity="0.62"
        />
        <circle cx="5" cy="0" r="1.15" fill={color} fillOpacity="0.85" />
        <circle cx="15" cy="0" r="1.15" fill={color} fillOpacity="0.85" />
      </g>
    );

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          stroke={color}
          strokeWidth={1.15 * s}
          strokeOpacity="0.78"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          stroke={color}
          strokeWidth={0.9 * s}
          strokeOpacity="0.68"
        />

        {topStops.map((x, idx) => (
          <React.Fragment key={`br-tb-${idx}`}>
            {renderTwist(`t-${idx}`, `translate(${x}, ${mid}) scale(${s})`)}
            {renderTwist(`b-${idx}`, `translate(${x}, ${h - mid}) scale(${s})`)}
          </React.Fragment>
        ))}

        {sideStops.map((y, idx) => (
          <React.Fragment key={`br-lr-${idx}`}>
            {renderTwist(`l-${idx}`, `translate(${mid}, ${y}) rotate(90) scale(${s})`)}
            {renderTwist(`r-${idx}`, `translate(${w - mid}, ${y}) rotate(90) scale(${s})`)}
          </React.Fragment>
        ))}

        {/* Corner Knotted Pearl Rosettes */}
        {[
          [mid, mid],
          [w - mid, mid],
          [mid, h - mid],
          [w - mid, h - mid],
        ].map(([cx, cy], idx) => (
          <g key={`br-c-${idx}`} transform={`translate(${cx}, ${cy}) scale(${s})`}>
            <circle cx="0" cy="0" r="5.6" stroke={color} strokeWidth="1.25" fill="none" />
            <circle cx="0" cy="0" r="2.2" fill={color} fillOpacity="0.88" />
          </g>
        ))}
      </svg>
    );
  }

  if (style === 'kids_stars') {
    const gap = 9 * s;
    const inner = inset + gap;
    const radius = 16 * s;
    const starStep = 56 * s;
    const topStops = getEdgeStops(inset + 54 * s, w - inset - 54 * s, starStep);
    const sideStops = getEdgeStops(inset + 54 * s, h - inset - 54 * s, starStep);

    const star5 = 'M 0 -7 L 2 -2 L 7 -2 L 3 1.5 L 4.5 6.5 L 0 3.5 L -4.5 6.5 L -3 1.5 L -7 -2 L -2 -2 Z';
    const sparkle4 = 'M 0 -4.5 Q 0.8 -0.8 4.5 0 Q 0.8 0.8 0 4.5 Q -0.8 0.8 -4.5 0 Q -0.8 -0.8 0 -4.5 Z';

    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
      >
        {/* Playful Rounded Double Frame */}
        <rect
          x={inset}
          y={inset}
          width={w - inset * 2}
          height={h - inset * 2}
          rx={radius}
          stroke={color}
          strokeWidth={2.0 * s}
          strokeOpacity="0.88"
        />
        <rect
          x={inner}
          y={inner}
          width={w - inner * 2}
          height={h - inner * 2}
          rx={Math.max(6, radius - gap * 0.55)}
          stroke={color}
          strokeWidth={1.0 * s}
          strokeOpacity="0.58"
          strokeDasharray={`${5 * s} ${4 * s}`}
        />

        {/* Twinkling Stars Along Top & Bottom Rails */}
        {topStops.map((x, idx) => (
          <React.Fragment key={`ks-tb-${idx}`}>
            <g transform={`translate(${x + starStep / 2}, ${inset + gap / 2}) scale(${s * 0.82})`}>
              {idx % 2 === 0 ? (
                <path d={star5} fill={color} fillOpacity="0.72" />
              ) : (
                <path d={sparkle4} fill={color} fillOpacity="0.65" />
              )}
            </g>
            <g transform={`translate(${x + starStep / 2}, ${h - inset - gap / 2}) scale(${s * 0.82})`}>
              {idx % 2 === 0 ? (
                <path d={star5} fill={color} fillOpacity="0.72" />
              ) : (
                <path d={sparkle4} fill={color} fillOpacity="0.65" />
              )}
            </g>
          </React.Fragment>
        ))}

        {/* Twinkling Stars Along Left & Right Rails */}
        {sideStops.map((y, idx) => (
          <React.Fragment key={`ks-lr-${idx}`}>
            <g transform={`translate(${inset + gap / 2}, ${y + starStep / 2}) scale(${s * 0.82})`}>
              {idx % 2 === 0 ? (
                <path d={sparkle4} fill={color} fillOpacity="0.65" />
              ) : (
                <path d={star5} fill={color} fillOpacity="0.72" />
              )}
            </g>
            <g transform={`translate(${w - inset - gap / 2}, ${y + starStep / 2}) scale(${s * 0.82})`}>
              {idx % 2 === 0 ? (
                <path d={sparkle4} fill={color} fillOpacity="0.65" />
              ) : (
                <path d={star5} fill={color} fillOpacity="0.72" />
              )}
            </g>
          </React.Fragment>
        ))}

        {/* Four Corner Star & Sparkle Clusters */}
        {[
          { x: inset + 16 * s, y: inset + 16 * s, sx: 1, sy: 1 },
          { x: w - inset - 16 * s, y: inset + 16 * s, sx: -1, sy: 1 },
          { x: inset + 16 * s, y: h - inset - 16 * s, sx: 1, sy: -1 },
          { x: w - inset - 16 * s, y: h - inset - 16 * s, sx: -1, sy: -1 },
        ].map((c, idx) => (
          <g key={`ks-c-${idx}`} transform={`translate(${c.x}, ${c.y}) scale(${c.sx * s}, ${c.sy * s})`}>
            <path d={star5} fill={color} fillOpacity="0.88" />
            <g transform="translate(15, 3) scale(0.75)">
              <path d={sparkle4} fill={color} fillOpacity="0.75" />
            </g>
            <g transform="translate(3, 15) scale(0.75)">
              <path d={sparkle4} fill={color} fillOpacity="0.75" />
            </g>
            <circle cx="12" cy="12" r="1.6" fill={color} fillOpacity="0.6" />
          </g>
        ))}
      </svg>
    );
  }

  // Default: 'filigree' — Illuminated fine-press Judaica border with symmetric floral scrollwork corners
  const gap = 8 * s;
  const cornerAnchor = inset + 4 * s;
  const cornerPath =
    'M 0 44 C 0 24, 6 12, 18 6 C 24 3, 34 0, 44 0 M 6 38 C 6 22, 12 14, 22 9 C 28 6, 34 6, 38 6 M 10 26 C 14 26, 18 22, 18 18 C 18 14, 22 10, 26 10 M 14 14 L 22 22';

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x={inset}
        y={inset}
        width={w - inset * 2}
        height={h - inset * 2}
        stroke={color}
        strokeWidth={1.4 * s}
        strokeOpacity="0.85"
      />
      <rect
        x={inset + gap}
        y={inset + gap}
        width={w - (inset + gap) * 2}
        height={h - (inset + gap) * 2}
        stroke={color}
        strokeWidth={0.75 * s}
        strokeOpacity="0.55"
      />
      {[
        { x: cornerAnchor, y: cornerAnchor, sx: 1, sy: 1 },
        { x: w - cornerAnchor, y: cornerAnchor, sx: -1, sy: 1 },
        { x: cornerAnchor, y: h - cornerAnchor, sx: 1, sy: -1 },
        { x: w - cornerAnchor, y: h - cornerAnchor, sx: -1, sy: -1 },
      ].map((c, idx) => (
        <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.sx * s}, ${c.sy * s})`}>
          <path
            d={cornerPath}
            stroke={color}
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="13" cy="13" r="2.2" fill={color} fillOpacity="0.85" />
          <circle cx="28" cy="12" r="1.3" fill={color} fillOpacity="0.7" />
          <circle cx="12" cy="28" r="1.3" fill={color} fillOpacity="0.7" />
        </g>
      ))}
    </svg>
  );
};

export const BorderCornerPreview: React.FC<{ style: BorderStyle; color: string }> = ({
  style,
  color,
}) => {
  if (style === 'none') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          stroke={color}
          strokeWidth="1"
          strokeOpacity="0.35"
          strokeDasharray="2 2"
        />
      </svg>
    );
  }

  if (style === 'custom_upload') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="1.5" stroke={color} strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M12 15V8M12 8L9 11M12 8L15 11" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (style === 'hairline') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 4 21 L 4 4 L 21 4" stroke={color} strokeWidth="1.2" />
      </svg>
    );
  }

  if (style === 'vilna_double') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="2.2" />
        <path d="M 7.5 21 L 7.5 7.5 L 21 7.5" stroke={color} strokeWidth="0.9" />
        <rect x="3" y="3" width="8" height="8" stroke={color} strokeWidth="1" />
        <rect x="5.5" y="5.5" width="3" height="3" fill={color} />
      </svg>
    );
  }

  if (style === 'jerusalem_arch') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 4 21 L 4 11 Q 4 5, 12 3 Q 20 5, 20 11 L 20 21" stroke={color} strokeWidth="1.4" />
        <path d="M 7 21 L 7 12 Q 7 8, 12 6.5 Q 17 8, 17 12 L 17 21" stroke={color} strokeWidth="0.8" strokeOpacity="0.65" />
        <polygon points="12,8.5 14,10.5 12,12.5 10,10.5" fill={color} />
      </svg>
    );
  }

  if (style === 'geometric') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1.4" />
        <path d="M 7 21 L 7 7 L 21 7" stroke={color} strokeWidth="0.85" />
        <path d="M 7 16 L 16 7" stroke={color} strokeWidth="1" />
        <polygon points="10,10 12,8 14,10 12,12" fill={color} />
      </svg>
    );
  }

  if (style === 'baroque_scroll') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1.5" />
        <path d="M 5 20 C 5 11, 11 5, 20 5" stroke={color} strokeWidth="1.15" />
        <path d="M 9 18 C 12 14, 14 12, 18 9" stroke={color} strokeWidth="0.95" />
        <circle cx="9.5" cy="9.5" r="2.2" stroke={color} strokeWidth="1" />
        <circle cx="9.5" cy="9.5" r="0.9" fill={color} />
      </svg>
    );
  }

  if (style === 'pomegranate_vine') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1.2" />
        <circle cx="9.5" cy="9.5" r="3.8" stroke={color} strokeWidth="1.15" />
        <path d="M 12 12 L 15 14 L 14 11" stroke={color} strokeWidth="0.9" />
        <path d="M 12 6 C 15 4, 18 4, 21 6 M 6 12 C 4 15, 4 18, 6 21" stroke={color} strokeWidth="0.95" />
      </svg>
    );
  }

  if (style === 'sephardic_mosaic') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1.2" />
        <g transform="translate(10, 10)">
          <rect x="-4" y="-4" width="8" height="8" stroke={color} strokeWidth="1" />
          <rect x="-4" y="-4" width="8" height="8" transform="rotate(45)" stroke={color} strokeWidth="1" />
          <circle cx="0" cy="0" r="1.4" fill={color} />
        </g>
      </svg>
    );
  }

  if (style === 'art_deco_gilded') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 10 L 6.5 10 L 6.5 6.5 L 10 6.5 L 10 3 L 21 3" stroke={color} strokeWidth="1.5" />
        <line x1="8" y1="8" x2="18" y2="11" stroke={color} strokeWidth="0.85" />
        <line x1="8" y1="8" x2="15" y2="15" stroke={color} strokeWidth="0.85" />
        <line x1="8" y1="8" x2="11" y2="18" stroke={color} strokeWidth="0.85" />
        <path d="M 15 8 A 7 7 0 0 1 8 15" stroke={color} strokeWidth="0.95" />
      </svg>
    );
  }

  if (style === 'greek_meander') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1.2" />
        <path d="M 11 21 L 11 11 L 21 11" stroke={color} strokeWidth="1" />
        <path d="M 11 9 L 11 5 L 19 5 L 19 9 L 14 9 L 14 7 L 17 7" stroke={color} strokeWidth="1" />
        <rect x="4.5" y="4.5" width="4.5" height="4.5" fill={color} fillOpacity="0.85" />
      </svg>
    );
  }

  if (style === 'braided_rope') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1" strokeOpacity="0.7" />
        <path d="M 10 5 C 13 5, 13 9, 16 9 C 19 9, 19 5, 21 5" stroke={color} strokeWidth="1.15" />
        <path d="M 10 9 C 13 9, 13 5, 16 5 C 19 5, 19 9, 21 9" stroke={color} strokeWidth="1.15" strokeOpacity="0.6" />
        <circle cx="6.8" cy="6.8" r="2.6" stroke={color} strokeWidth="1.1" />
        <circle cx="6.8" cy="6.8" r="1" fill={color} />
      </svg>
    );
  }

  if (style === 'kids_stars') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M 3 21 L 3 9 Q 3 3, 9 3 L 21 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M 11 7 L 12.2 10 L 15.2 10 L 12.8 11.8 L 13.7 14.8 L 11 13 L 8.3 14.8 L 9.2 11.8 L 6.8 10 L 9.8 10 Z"
          fill={color}
          fillOpacity="0.9"
        />
        <circle cx="17.5" cy="8.5" r="1.3" fill={color} fillOpacity="0.7" />
        <circle cx="8.5" cy="17.5" r="1.3" fill={color} fillOpacity="0.7" />
      </svg>
    );
  }

  // Filigree
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M 3 21 L 3 3 L 21 3" stroke={color} strokeWidth="1.3" />
      <path d="M 6 20 C 6 12, 12 6, 20 6" stroke={color} strokeWidth="1.1" />
      <circle cx="10" cy="10" r="1.8" fill={color} />
    </svg>
  );
};

interface EmblemProps {
  style: EmblemStyle;
  color: string;
}

export const CardEmblem: React.FC<EmblemProps> = ({ style, color }) => {
  if (style === 'none') return null;

  if (style === 'goblet') {
    return (
      <svg width="48" height="30" viewBox="0 0 64 38" fill="none" aria-hidden="true">
        {/* Decorative flanking vine tendrils */}
        <path
          d="M19 20 C13 20, 9 16, 6 12 M18 24 C13 26, 9 26, 6 24"
          stroke={color}
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        <path
          d="M45 20 C51 20, 55 16, 58 12 M46 24 C51 26, 55 26, 58 24"
          stroke={color}
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        {/* Kiddush Cup Bowl */}
        <path
          d="M23 6 H41 L39.5 15.5 C38.8 20.2, 35.8 23, 32 23 C28.2 23, 25.2 20.2, 24.5 15.5 Z"
          stroke={color}
          strokeWidth="1.6"
          fill={color}
          fillOpacity="0.14"
          strokeLinejoin="round"
        />
        {/* Engraved cup band */}
        <path d="M24.2 11.5 H39.8" stroke={color} strokeWidth="0.95" strokeOpacity="0.75" />
        {/* Stem & Knop */}
        <line x1="32" y1="23" x2="32" y2="32.5" stroke={color} strokeWidth="1.65" />
        <circle cx="32" cy="27.2" r="2.1" fill={color} fillOpacity="0.82" />
        {/* Footed Base */}
        <path
          d="M24 34.5 Q32 30.5 40 34.5 Z"
          stroke={color}
          strokeWidth="1.5"
          fill={color}
          fillOpacity="0.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (style === 'candles') {
    return (
      <svg width="50" height="30" viewBox="0 0 64 38" fill="none" aria-hidden="true">
        {/* Left Flame */}
        <path
          d="M22 4 C22 4, 24.8 7.5, 24.8 9.8 A2.8 2.8 0 0 1 19.2 9.8 C19.2 7.5, 22 4, 22 4 Z"
          fill={color}
          fillOpacity="0.88"
        />
        {/* Right Flame */}
        <path
          d="M42 4 C42 4, 44.8 7.5, 44.8 9.8 A2.8 2.8 0 0 1 39.2 9.8 C39.2 7.5, 42 4, 42 4 Z"
          fill={color}
          fillOpacity="0.88"
        />
        {/* Left Candlestick */}
        <rect x="20.2" y="13.5" width="3.6" height="8" rx="0.8" stroke={color} strokeWidth="1.35" />
        <path d="M18 21.5 H26" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <line x1="22" y1="21.5" x2="22" y2="32.5" stroke={color} strokeWidth="1.5" />
        <path d="M16.5 34.5 Q22 31.2 27.5 34.5 Z" stroke={color} strokeWidth="1.35" fill={color} fillOpacity="0.18" />
        {/* Right Candlestick */}
        <rect x="40.2" y="13.5" width="3.6" height="8" rx="0.8" stroke={color} strokeWidth="1.35" />
        <path d="M38 21.5 H46" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <line x1="42" y1="21.5" x2="42" y2="32.5" stroke={color} strokeWidth="1.5" />
        <path d="M36.5 34.5 Q42 31.2 47.5 34.5 Z" stroke={color} strokeWidth="1.35" fill={color} fillOpacity="0.18" />
        {/* Center Star Accent */}
        <polygon points="32,14 33.4,17.2 36.6,18.6 33.4,20 32,23.2 30.6,20 27.4,18.6 30.6,17.2" fill={color} fillOpacity="0.58" />
      </svg>
    );
  }

  if (style === 'keter') {
    return (
      <svg width="46" height="24" viewBox="0 0 60 32" fill="none" aria-hidden="true">
        <path
          d="M10 24 L6 11 L18 16 L30 5 L42 16 L54 11 L50 24 Z"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="10" y1="28" x2="50" y2="28" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30" cy="4" r="2" fill={color} />
        <circle cx="6" cy="10" r="1.6" fill={color} />
        <circle cx="54" cy="10" r="1.6" fill={color} />
        <circle cx="30" cy="18" r="2" stroke={color} strokeWidth="1.2" />
      </svg>
    );
  }

  if (style === 'menorah') {
    return (
      <svg width="40" height="28" viewBox="0 0 50 36" fill="none" aria-hidden="true">
        <line x1="25" y1="5" x2="25" y2="30" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M19 31 L25 27 L31 31 Z" stroke={color} strokeWidth="1.4" fill="none" />
        <line x1="16" y1="32" x2="34" y2="32" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M17 8 C17 17, 33 17, 33 8" stroke={color} strokeWidth="1.35" strokeLinecap="round" />
        <path d="M12 8 C12 21, 38 21, 38 8" stroke={color} strokeWidth="1.35" strokeLinecap="round" />
        <path d="M7 8 C7 25, 43 25, 43 8" stroke={color} strokeWidth="1.35" strokeLinecap="round" />
        {[7, 12, 17, 25, 33, 38, 43].map((x) => (
          <circle key={x} cx={x} cy={x === 25 ? 3.5 : 6} r="1.2" fill={color} />
        ))}
      </svg>
    );
  }

  if (style === 'pomegranate') {
    return (
      <svg width="42" height="26" viewBox="0 0 56 32" fill="none" aria-hidden="true">
        <path d="M24 8 L26 4 L28 7 L30 4 L32 8" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="28" cy="18" r="9.5" stroke={color} strokeWidth="1.5" />
        <path d="M24 16 Q28 21 32 16" stroke={color} strokeWidth="1.1" strokeOpacity="0.7" />
        <path d="M17 20 C12 20, 8 17, 5 14 M16 23 C12 25, 9 25, 6 24" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        <path d="M39 20 C44 20, 48 17, 51 14 M40 23 C44 25, 47 25, 50 24" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (style === 'sun') {
    return (
      <svg width="52" height="28" viewBox="0 0 64 34" fill="none" aria-hidden="true">
        <path d="M10 26 H54" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
        <path d="M20 26 A12 12 0 0 1 44 26" stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.2" />
        {[
          [32, 4, 32, 10],
          [16, 10, 20, 14],
          [48, 10, 44, 14],
          [11, 20, 16, 21],
          [53, 20, 48, 21],
          [23, 6, 25, 11],
          [41, 6, 39, 11],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }

  if (style === 'star') {
    return (
      <svg width="52" height="26" viewBox="0 0 64 32" fill="none" aria-hidden="true">
        <path
          d="M32 3 L35 12 L44 12 L36.8 17.5 L39.5 26.5 L32 21 L24.5 26.5 L27.2 17.5 L20 12 L29 12 Z"
          stroke={color}
          strokeWidth="1.4"
          fill={color}
          fillOpacity="0.24"
          strokeLinejoin="round"
        />
        <path
          d="M12 12 L13.5 16 L17.5 16 L14.2 18.4 L15.4 22.4 L12 20 L8.6 22.4 L9.8 18.4 L6.5 16 L10.5 16 Z"
          fill={color}
          fillOpacity="0.72"
        />
        <path
          d="M52 12 L53.5 16 L57.5 16 L54.2 18.4 L55.4 22.4 L52 20 L48.6 22.4 L49.8 18.4 L46.5 16 L50.5 16 Z"
          fill={color}
          fillOpacity="0.72"
        />
      </svg>
    );
  }

  // Olive branch
  return (
    <svg width="56" height="22" viewBox="0 0 72 26" fill="none" aria-hidden="true">
      <path d="M8 18 Q36 8 64 18" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
      <path d="M20 14 Q16 7 24 8 Q24 13 20 14 Z" stroke={color} strokeWidth="1.1" />
      <path d="M30 12 Q29 5 36 7 Q35 12 30 12 Z" stroke={color} strokeWidth="1.1" />
      <path d="M42 12 Q43 5 36 7" stroke={color} strokeWidth="1.1" />
      <path d="M52 14 Q56 7 48 8 Q48 13 52 14 Z" stroke={color} strokeWidth="1.1" />
      <circle cx="36" cy="15" r="2" fill={color} fillOpacity="0.8" />
    </svg>
  );
};

export type KidPrayerIconType =
  | 'modeh_ani'
  | 'netilat_yadayim'
  | 'torah_tzivah'
  | 'asher_yatzar'
  | 'elohai_neshamah'
  | 'birkot_hatorah'
  | 'morning_blessings'
  | 'yehi_ratzon'
  | 'shema';

export const KidPrayerIcon: React.FC<{ type: KidPrayerIconType; color: string }> = ({
  type,
  color,
}) => {
  if (type === 'modeh_ani') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="13" r="4.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.7" />
        <path
          d="M12 4.5V6.5M5.8 7.5L7.2 8.9M18.2 7.5L16.8 8.9M3.5 13H5.5M18.5 13H20.5M4 19H20"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === 'netilat_yadayim') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 4.5C9 4.5 5 9.6 5 12.5A4 4 0 0 0 13 12.5C13 9.6 9 4.5 9 4.5Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 9.5C16.5 9.5 13.8 13.1 13.8 15.2A2.7 2.7 0 0 0 19.2 15.2C19.2 13.1 16.5 9.5 16.5 9.5Z"
          fill={color}
          fillOpacity="0.18"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'torah_tzivah' || type === 'birkot_hatorah') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="3.2" height="12" rx="1.4" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.18" />
        <rect x="16.8" y="6" width="3.2" height="12" rx="1.4" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.18" />
        <path d="M7.2 7.5H16.8V16.5H7.2Z" stroke={color} strokeWidth="1.4" />
        <path d="M9.5 10.2H14.5M9.5 13.2H14.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M5.6 4V6M5.6 18V20M18.4 4V6M18.4 18V20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'asher_yatzar') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 19.5C12 19.5 4.5 14.6 4.5 9.5A4.2 4.2 0 0 1 12 6.8A4.2 4.2 0 0 1 19.5 9.5C19.5 14.6 12 19.5 12 19.5Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'elohai_neshamah') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4C12 4 16.5 8.8 16.5 13A4.5 4.5 0 1 1 7.5 13C7.5 8.8 12 4 12 4Z"
          fill={color}
          fillOpacity="0.2"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="13.5" r="1.8" fill={color} />
      </svg>
    );
  }
  if (type === 'yehi_ratzon') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.8L18.5 6.4V11.8C18.5 15.8 15.6 18.8 12 20.2C8.4 18.8 5.5 15.8 5.5 11.8V6.4L12 3.8Z"
          fill={color}
          fillOpacity="0.2"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'shema') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 17L3.5 8.5L8.5 11.5L12 5.5L15.5 11.5L20.5 8.5L19 17H5Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="5.5" y1="19.5" x2="18.5" y2="19.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  // morning_blessings — sparkling star
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4L14.3 9.2L20 9.8L15.7 13.6L17 19.2L12 16.2L7 19.2L8.3 13.6L4 9.8L9.7 9.2L12 4Z"
        fill={color}
        fillOpacity="0.24"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface DividerProps {
  style: DividerStyle;
  color: string;
}

export const SectionDivider: React.FC<DividerProps> = ({ style, color }) => {
  if (style === 'none') return <div className="my-2" />;

  if (style === 'hairline') {
    return (
      <div className="my-2.5 flex items-center justify-center">
        <div className="h-px w-full opacity-35" style={{ backgroundColor: color }} />
      </div>
    );
  }

  if (style === 'diamond') {
    return (
      <div className="my-2.5 flex items-center justify-center gap-2.5">
        <div className="h-px flex-1 opacity-35" style={{ backgroundColor: color }} />
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
          <polygon points="9,1 14,5 9,9 4,5" stroke={color} strokeWidth="1.1" />
          <circle cx="9" cy="5" r="1.2" fill={color} />
        </svg>
        <div className="h-px flex-1 opacity-35" style={{ backgroundColor: color }} />
      </div>
    );
  }

  // Ornamental
  return (
    <div className="my-2.5 flex items-center justify-center gap-2">
      <div className="h-px flex-1 opacity-35" style={{ backgroundColor: color }} />
      <svg width="44" height="10" viewBox="0 0 44 10" fill="none" aria-hidden="true">
        <path d="M2 5 Q10 1 16 5 Q10 9 2 5 Z" stroke={color} strokeWidth="0.9" strokeOpacity="0.75" />
        <polygon points="22,1.5 25.5,5 22,8.5 18.5,5" fill={color} fillOpacity="0.8" />
        <path d="M42 5 Q34 1 28 5 Q34 9 42 5 Z" stroke={color} strokeWidth="0.9" strokeOpacity="0.75" />
      </svg>
      <div className="h-px flex-1 opacity-35" style={{ backgroundColor: color }} />
    </div>
  );
};
