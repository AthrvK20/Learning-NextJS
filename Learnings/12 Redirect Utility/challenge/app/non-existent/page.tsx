import { redirect } from 'next/navigation';

const NotExistingPage = () => {
    redirect('/not-found');
};

export default NotExistingPage;
