import { ReactNode } from 'react';
import { Metadata } from 'next';

// Custom Static Metadata
export const metadata: Metadata = {
    title: 'Page Created By Atharva',
    description: 'This is an About Page',
};

const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <div>
            <div>{children}</div>
        </div>
    );
};

export default Layout;
