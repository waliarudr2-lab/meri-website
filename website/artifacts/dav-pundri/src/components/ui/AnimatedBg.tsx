interface AnimatedBgProps {
  density?: "light" | "medium" | "rich";
}

export default function AnimatedBg({ density = "medium" }: AnimatedBgProps) {
  const count = density === "light" ? 6 : density === "rich" ? 18 : 12;

  const circles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 40 + ((i * 37) % 120),
    top: (i * 53) % 100,
    left: (i * 67) % 100,
    opacity: 0.03 + (i % 5) * 0.01,
    duration: 8 + (i % 6) * 2,
    delay: (i % 4) * 1.5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {circles.map((c) => (
        <div
          key={c.id}
          className="absolute rounded-full bg-primary animate-pulse"
          style={{
            width: c.size,
            height: c.size,
            top: `${c.top}%`,
            left: `${c.left}%`,
            opacity: c.opacity,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
