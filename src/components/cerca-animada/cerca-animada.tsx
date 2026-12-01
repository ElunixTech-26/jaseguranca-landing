"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./cerca-animada.module.css";

// Cerca elétrica sendo montada sobre o muro, com a marca J.A se formando atrás.
// SVG + CSS puro: não pesa no carregamento e fica nítido em qualquer tela.
// Só começa quando aparece na tela (no celular ela fica abaixo do texto).

const HASTES = [50, 150, 250, 350, 450, 550];
const FIOS = [190, 222, 254, 286, 318];
const TOPO_MURO = 352;
const TOPO_HASTE = 170;

export default function CercaAnimada() {
  const ref = useRef<HTMLDivElement>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setTocando(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${styles.wrap} ${tocando ? styles.play : ""}`}>
      <svg
        viewBox="0 0 600 500"
        preserveAspectRatio="xMidYMid meet"
        className={styles.svg}
        role="img"
        aria-label="Animação de uma cerca elétrica sendo instalada sobre o muro, com a marca J.A Segurança ao fundo"
      >
        <defs>
          <linearGradient id="muro" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#334155" />
            <stop offset="1" stopColor="#1E293B" />
          </linearGradient>
          <filter id="brilho" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Marca ao fundo */}
        <text
          x="300"
          y="255"
          textAnchor="middle"
          className={styles.marca}
          style={{ fontFamily: "var(--font-poppins-next), sans-serif", fontWeight: 800, fontSize: 190 }}
        >
          J.A
        </text>

        {/* Muro */}
        <rect x="0" y={TOPO_MURO + 8} width="600" height="140" fill="url(#muro)" />
        <g stroke="#2B3647" strokeWidth="1.5">
          {[392, 428, 464].map((y) => (
            <line key={y} x1="0" y1={y} x2="600" y2={y} />
          ))}
          {[392, 428, 464].map((y, linha) =>
            Array.from({ length: 7 }, (_, i) => {
              const x = i * 100 + (linha % 2 ? 50 : 0);
              return <line key={`${y}-${i}`} x1={x} y1={y} x2={x} y2={y + 36} />;
            })
          )}
        </g>
        <rect x="0" y={TOPO_MURO} width="600" height="12" rx="2" fill="#475569" />
        <text
          x="30"
          y="414"
          className={styles.marcaSub}
          fill="#9AA4B2"
          style={{ fontFamily: "var(--font-poppins-next), sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 4 }}
        >
          SEGURANÇA ELETRÔNICA
        </text>

        {/* Hastes */}
        {HASTES.map((x, i) => (
          <rect
            key={x}
            x={x - 3}
            y={TOPO_HASTE}
            width="6"
            height={TOPO_MURO - TOPO_HASTE}
            rx="2"
            fill="#CBD5E1"
            className={styles.haste}
            style={{ animationDelay: `${0.6 + i * 0.12}s` }}
          />
        ))}

        {/* Isoladores */}
        {HASTES.map((x, i) =>
          FIOS.map((y, j) => (
            <rect
              key={`${x}-${y}`}
              x={x - 7}
              y={y - 4}
              width="14"
              height="8"
              rx="3"
              fill="#0B1120"
              stroke="#64748B"
              strokeWidth="1"
              className={styles.isolador}
              style={{ animationDelay: `${1.3 + i * 0.05 + j * 0.03}s` }}
            />
          ))
        )}

        {/* Fios */}
        {FIOS.map((y, j) => (
          <line
            key={y}
            x1="30"
            y1={y}
            x2="570"
            y2={y}
            stroke="#CBD5E1"
            strokeWidth="1.6"
            className={styles.fio}
            style={{ animationDelay: `${1.9 + j * 0.12}s` }}
          />
        ))}

        {/* Pulso de energia correndo pela linha */}
        {FIOS.map((y, j) => (
          <line
            key={`p-${y}`}
            x1="30"
            y1={y}
            x2="570"
            y2={y}
            stroke="#2EA3D8"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#brilho)"
            className={styles.pulso}
            style={{ animationDelay: `${3.2 + j * 0.06}s, ${8 + j * 0.06}s` }}
          />
        ))}

        {/* Central de choque */}
        <g className={styles.central}>
          <line x1="520" y1="398" x2="550" y2={TOPO_MURO + 12} stroke="#64748B" strokeWidth="1.5" />
          <rect x="460" y="398" width="96" height="58" rx="8" fill="#0F172A" stroke="#2EA3D8" strokeWidth="1.5" />
          <circle cx="478" cy="416" r="5" className={styles.led} />
          <text x="490" y="420" fill="#E6EDF3" style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>
            CENTRAL
          </text>
          <rect x="472" y="432" width="72" height="12" rx="3" fill="#1E293B" />
        </g>

        {/* Selo final */}
        <g className={styles.selo}>
          <rect x="24" y="24" width="262" height="36" rx="18" fill="rgba(15,23,42,0.85)" stroke="#2EA3D8" strokeWidth="1" />
          <circle cx="46" cy="42" r="5" fill="#22C55E" />
          <text
            x="60"
            y="47"
            fill="#E6EDF3"
            textLength="208"
            lengthAdjust="spacingAndGlyphs"
            style={{ fontFamily: "var(--font-inter-next), sans-serif", fontSize: 14, fontWeight: 600 }}
          >
            Cerca ligada · alarme armado
          </text>
        </g>
      </svg>
    </div>
  );
}
