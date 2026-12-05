// Background for the welcome screen: the illuminated world-map photo
// (frontend/public/world-map.jpg) with a violet tint so white text stays readable.

export default function HeroScene() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <img
                src="/world-map.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-[65%_center] md:object-center scale-105"
            />
            {/* overall tint: keeps the theme and contrast */}
            <div className="absolute inset-0 bg-[#2a1f6b]/35 mix-blend-multiply" />
            {/* darker on the left where the text sits, lighter on the right to show the map */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0a1f]/95 via-[#0b0a1f]/55 via-45% to-transparent" />
            {/* soft fade at top and bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0a1f]/40 via-transparent to-[#0b0a1f]/70" />
            {/* subtle violet glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(139,92,246,0.18),transparent_60%)]" />
        </div>
    )
}
