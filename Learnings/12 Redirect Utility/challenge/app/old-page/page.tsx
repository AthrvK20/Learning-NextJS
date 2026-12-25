'use client';
import { redirect } from 'next/navigation';
import { useState } from 'react';

const OldPage = () => {
    const [time, setTime] = useState(5);

    setTimeout(() => {
        setTime(time - 1);
    }, 1000);

    if (time === 0) {
        redirect('/new-page');
    }

    return (
        <div>
            <h1>Old Page</h1>
            <p>This is an old Page</p>
            <p>You will be redirected to the new page in {time} seconds</p>
        </div>
    );
};

export default OldPage;
