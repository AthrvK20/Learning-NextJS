import Link from 'next/link';
import { ReactNode } from 'react';
const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <div>
            <div className="border-2 m-5">
                <ul className="list-disc pl-5">
                    <li>
                        <Link href="/login">Login</Link>
                    </li>
                    <li>
                        <Link href="/login/loginuser">Login User</Link>
                    </li>
                    <li>
                        <Link href="/login/loginadmin">Login Admin</Link>
                    </li>
                </ul>
            </div>

            <div>{children}</div>
        </div>
    );
};

export default Layout;
