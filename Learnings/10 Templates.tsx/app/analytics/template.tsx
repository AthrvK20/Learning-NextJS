'use client';

import { useState } from 'react';
import Link from 'next/link';
import '@/app/globals.css';

/*
    See, when using template.tsx file, the input field clears when click the Link
*/

const AnalyticsLayout = () => {
    const [name, setName] = useState('');
    return (
        <div className="m-10 border p-10">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border m-2"
            />
            <br />
            <Link className="bg-teal-300" href="/analytics/revenue">
                Revenue
            </Link>
            <br />
            <Link className="bg-teal-300" href="/analytics/stats">
                Stats
            </Link>
        </div>
    );
};

export default AnalyticsLayout;
