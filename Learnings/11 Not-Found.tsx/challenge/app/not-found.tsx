import Link from 'next/link';

const NotFound = () => {
    return (
        <div className="flex justify-center items-center flex-col h-screen">
            <h1 className="text-red-400">Page Not Found</h1>
            <p>The Page you are trying to visit does not exits</p>
            <p>
                You might want to check the URL or visit{' '}
                <Link href="/">Home</Link>
            </p>
        </div>
    );
};

export default NotFound;
