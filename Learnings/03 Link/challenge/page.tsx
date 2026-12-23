import Navbar from '@/components/NavBar';
import Link from 'next/link';

export default function Home() {
    return (
        <div>
            <h1>Welcome to the Home Page</h1>
            <p>This is the landing page</p>
            <Link href='/dashboard'>Go to the dashboard</Link>
        </div>
    );
}
