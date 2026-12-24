// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import '@/app/globals.css';

// /*
//     Keeps the input field intact even when clicking the Link
//     When you want to clear the input field after clicking the Link or button use template.txt
//
//     layout.tsx preserves the state, whereas template.tsx does not preserve the state
// */

// const AnalyticsLayout = () => {
//     const [name, setName] = useState('');
//     return (
//         <div className="m-10 border p-10">
//             <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="border m-2"
//             />
//             <br />
//             <Link className="bg-teal-300" href="/analytics/revenue">
//                 Revenue
//             </Link>
//             <br />
//             <Link className="bg-teal-300" href="/analytics/stats">
//                 Stats
//             </Link>
//         </div>
//     );
// };

// export default AnalyticsLayout;
