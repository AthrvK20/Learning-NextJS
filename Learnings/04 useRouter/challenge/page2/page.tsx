'use client';
import { useRouter } from 'next/navigation';

export default function Page2() {
    const router = useRouter();

    const navigateToPageOne = () => {
        router.back();
    };
    return (
        <div>
            <h1>Page2</h1>
            <button onClick={navigateToPageOne}>Navigate To Page1</button>
        </div>
    );
}
