
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h2>Pokémon Explorer</h2>

            <div className="nav-links">
                <Link href="/">Home</Link>
                <Link href="/explore">Explore</Link>
                <Link href="/team">My Team</Link>
            </div>
        </nav>
    );
}
