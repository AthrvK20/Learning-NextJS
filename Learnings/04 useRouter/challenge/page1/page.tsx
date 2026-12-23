'use client';
import { useRouter } from 'next/navigation';

export default function Page1() {
    const router = useRouter();

    const navigate = (path: string) => {
        router.push(`${path}`);
    };

    return (
        <div>
            <h1>Page1</h1>
            <button onClick={() => navigate('/page2')}>
                Navigate To Page2
            </button>
        </div>
    );
}
