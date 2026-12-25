import { redirect } from 'next/navigation';

const User = () => {
    // Automatically redirects to the /about page, when someone visits /user
    redirect('/about');

    return (
        <div>
            <h1>User Page</h1>
        </div>
    );
};

export default User;
