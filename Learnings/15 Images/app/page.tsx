import Image from 'next/image';

// Internal Image
import taffyImg from '../../public/Taffy_Portrait.webp';

export default function Home() {
    return (
        <div>
            <h1>This is Home Page</h1>

            {/* Internal Image */}
            <Image src={taffyImg} alt="taffy image" />

            {/* External Image */}
            {/* For Exterenal Images you need to specify width, height, and add the domains inside images in next.config.ts */}
            <Image
                src="https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Mountain with Cherry Blossom Tree"
                width={400}
                height={600}
            />
        </div>
    );
}
