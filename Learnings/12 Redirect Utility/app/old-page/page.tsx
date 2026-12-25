'use client';
import { redirect } from 'next/navigation';
import { useState } from 'react';

const OldPage = () => {
    const [time, setTime] = useState(2);

    // Redirects to new page after 2 secondss
    setTimeout(() => {
        setTime(time - 1);
    }, 1000);

    if (time === 0) {
        redirect('/new-page');
    }

    return (
        <div>
            <h1>OldPage</h1>
            <p>This is an Old Page</p>
            <p>Your Will be redirected to the new page in {time} seconds</p>
        </div>
    );
};

export default OldPage;
