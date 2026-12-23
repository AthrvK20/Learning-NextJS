import Link from 'next/link';

export default function Navbar() {
    return (
        <nav>
            <ul>
                <div>
                    <h1>Logo</h1>
                </div>

                <div>
                    <Link href='/'>Home</Link>
                    <Link href='/about'>About</Link>
                    <Link href='/portfolio'>Portfolio</Link>
                </div>
            </ul>
        </nav>
    );
}
