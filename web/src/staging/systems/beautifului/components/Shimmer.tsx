// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
/** Shimmering label — signals the agent is processing. */
export function Shimmer({ children, className = "", }: {
    children: React.ReactNode;
    className?: string;
}) {
    return (<span className={buClass(`inline-block bg-clip-text text-transparent ${className}`)} style={{
            backgroundImage: "linear-gradient(90deg, var(--stg-bu-ink-3) 35%, var(--stg-bu-ink) 50%, var(--stg-bu-ink-3) 65%)",
            backgroundSize: "200% 100%",
            animation: "stg-bu-shimmer-text 1.8s linear infinite",
        }}>
      {children}
    </span>);
}
