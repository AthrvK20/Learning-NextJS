// The metadata can be defined into the layout.tsx file or in the page.tsx file itself

import { Metadata } from 'next';

// Metadata for Static Pages
export const metadata: Metadata = {
    title: 'Created by Atharva',
    description: 'This is an about page. It is Made With Love By Atharva',
};

const About = () => {
    return (
        <div>
            <h1>About Page</h1>
        </div>
    );
};

export default About;
