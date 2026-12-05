// Decorative background for the welcome screen: night sky, snow-capped
// mountain, pagoda and cherry blossoms. Pure SVG, so no image download needed.
// If a photo exists at /hero.jpg (frontend/public/hero.jpg) it is layered on top.

import { useState } from 'react'

const blossoms = (cx, cy, r, count, seed) => {
    // deterministic pseudo-random cluster of petals
    const out = []
    let s = seed
    const rand = () => {
        s = (s * 9301 + 49297) % 233280
        return s / 233280
    }
    for (let i = 0; i < count; i++) {
        const a = rand() * Math.PI * 2
        const d = Math.sqrt(rand()) * r
        out.push({
            x: cx + Math.cos(a) * d,
            y: cy + Math.sin(a) * d * 0.75,
            r: 3 + rand() * 7,
            o: 0.45 + rand() * 0.5,
            c: rand() > 0.5 ? '#f9a8d4' : rand() > 0.5 ? '#f472b6' : '#fbcfe8',
        })
    }
    return out
}

const clusters = [
    ...blossoms(1290, 140, 150, 140, 7),
    ...blossoms(1150, 90, 90, 60, 11),
    ...blossoms(1380, 330, 110, 90, 17),
    ...blossoms(1060, 560, 120, 90, 23),
    ...blossoms(1330, 620, 140, 110, 29),
    ...blossoms(880, 640, 90, 50, 31),
]

const stars = Array.from({ length: 60 }, (_, i) => ({
    x: (i * 137.5) % 1440,
    y: ((i * 61.3) % 380) + 10,
    r: (i % 3) * 0.4 + 0.5,
    o: 0.25 + ((i * 7) % 10) / 20,
}))

function Pagoda({ x, y }) {
    const tiers = [
        { w: 210, h: 90, roof: 34 },
        { w: 180, h: 78, roof: 30 },
        { w: 150, h: 68, roof: 27 },
        { w: 120, h: 58, roof: 24 },
        { w: 92, h: 50, roof: 21 },
    ]
    let cy = y
    const parts = []
    tiers.forEach((t, i) => {
        const bodyTop = cy - t.h
        parts.push(
            <g key={i}>
                <rect x={x - t.w / 2 + 22} y={bodyTop + t.roof - 4} width={t.w - 44} height={t.h - t.roof + 4} fill="#7f1d1d" />
                {Array.from({ length: 5 }).map((_, k) => (
                    <rect key={k} x={x - t.w / 2 + 30 + k * ((t.w - 60) / 5)} y={bodyTop + t.roof + 4} width={(t.w - 60) / 5 - 6} height={t.h - t.roof - 10} fill="#fcd34d" opacity="0.35" />
                ))}
                <path
                    d={`M ${x - t.w / 2 - 18} ${bodyTop + t.roof + 2}
                        Q ${x - t.w / 2 + 10} ${bodyTop + t.roof - 6} ${x - t.w / 2 + 24} ${bodyTop + 6}
                        L ${x + t.w / 2 - 24} ${bodyTop + 6}
                        Q ${x + t.w / 2 - 10} ${bodyTop + t.roof - 6} ${x + t.w / 2 + 18} ${bodyTop + t.roof + 2}
                        L ${x + t.w / 2 - 6} ${bodyTop + t.roof + 6} L ${x - t.w / 2 + 6} ${bodyTop + t.roof + 6} Z`}
                    fill="#dc2626"
                />
                <path
                    d={`M ${x - t.w / 2 + 24} ${bodyTop + 6} L ${x + t.w / 2 - 24} ${bodyTop + 6} L ${x + t.w / 2 - 34} ${bodyTop} L ${x - t.w / 2 + 34} ${bodyTop} Z`}
                    fill="#1f1235"
                />
            </g>
        )
        cy = bodyTop + 6
    })
    parts.push(<rect key="spire" x={x - 3} y={cy - 70} width="6" height="70" fill="#3b1d4a" />)
    return <g>{parts}</g>
}

export default function HeroScene() {
    const [photoOk, setPhotoOk] = useState(true)

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
                <defs>
                    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#0b0a24" />
                        <stop offset="0.55" stopColor="#2a1f5c" />
                        <stop offset="1" stopColor="#4c2a7a" />
                    </linearGradient>
                    <radialGradient id="glow" cx="0.62" cy="0.42" r="0.45">
                        <stop offset="0" stopColor="#c4b5fd" stopOpacity="0.55" />
                        <stop offset="1" stopColor="#c4b5fd" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="mount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#6d5bb8" />
                        <stop offset="1" stopColor="#1e1647" />
                    </linearGradient>
                    <linearGradient id="snow" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#ffffff" />
                        <stop offset="1" stopColor="#c7c3f0" />
                    </linearGradient>
                    <linearGradient id="leftFade" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#0b0a1f" stopOpacity="0.95" />
                        <stop offset="0.45" stopColor="#0b0a1f" stopOpacity="0.55" />
                        <stop offset="0.75" stopColor="#0b0a1f" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0.6" stopColor="#0b0a1f" stopOpacity="0" />
                        <stop offset="1" stopColor="#0b0a1f" stopOpacity="0.9" />
                    </linearGradient>
                </defs>

                <rect width="1440" height="760" fill="url(#sky)" />
                {stars.map((s, i) => (
                    <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
                ))}
                <rect width="1440" height="760" fill="url(#glow)" />

                {/* sweeping light arc */}
                <path d="M 420 760 C 560 360 820 90 1260 -20 L 1440 -20 L 1440 0 C 1000 120 700 380 560 760 Z" fill="#a78bfa" opacity="0.08" />

                {/* distant hills */}
                <path d="M 0 600 Q 300 540 560 580 T 1100 560 T 1440 590 L 1440 760 L 0 760 Z" fill="#1c1540" opacity="0.9" />

                {/* main mountain */}
                <path d="M 470 640 L 790 300 Q 805 286 820 300 L 1180 640 Z" fill="url(#mount)" />
                <path d="M 790 300 Q 805 286 820 300 L 900 382 L 872 372 L 850 392 L 826 366 L 800 390 L 778 366 L 752 384 L 724 372 Z" fill="url(#snow)" />

                {/* foreground ridge / trees */}
                <path d="M 0 700 Q 200 650 420 680 T 860 670 T 1440 690 L 1440 760 L 0 760 Z" fill="#120d2e" />

                <Pagoda x={1250} y={700} />

                {clusters.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.c} opacity={p.o} />
                ))}

                <rect width="1440" height="760" fill="url(#leftFade)" />
                <rect width="1440" height="760" fill="url(#bottomFade)" />
            </svg>

            {photoOk && (
                <img
                    src="/hero.jpg"
                    alt=""
                    onError={() => setPhotoOk(false)}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ maskImage: 'linear-gradient(to right, transparent 15%, black 55%)', WebkitMaskImage: 'linear-gradient(to right, transparent 15%, black 55%)' }}
                />
            )}
        </div>
    )
}
