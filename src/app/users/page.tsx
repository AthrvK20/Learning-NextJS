import { Metadata } from 'next';

// Metadata for static pages
export const metadata: Metadata = {
    title: 'Users Page',
    description: 'This is the users page',
};

const Users = () => {
    return (
        <div>
            <h1>Users</h1>
        </div>
    );
};

export default Users;
