'use client';
import { useRouter } from 'next/navigation';

export default function Home() {
    const router = useRouter();
    console.log(router);

    const navigate = (page: string) => {
        // .push method: navigates to the mentioned location
        router.push(`/${page}`);

        // .refresh method: refreshes the page
        // router.refresh()

        // .back method: navigates to 1 page back
        // router.back()
    };

    return (
        <div>
            <h1>Welcome to the Home Page</h1>
            <button onClick={() => navigate('login')}>
                Go To The Login Page
            </button>
        </div>
    );
}
