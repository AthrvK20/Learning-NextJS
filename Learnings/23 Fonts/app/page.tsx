// Choose and Importing the font from next/font/google
import { Bebas_Neue } from 'next/font/google';

// Create Instance of the form
// Provide Subset
// Provide Weight to the font
const bebasFont = Bebas_Neue({
    subsets: ['latin'],
    weight: '400',
});

// Then provide it as a classname to the specific attributes

export default function Home() {
    return (
        <div>
            <h1>This is Home Page</h1>
            <p className={`${bebasFont.className}`}>
                This is some random text in Bebas Neue Font
            </p>
        </div>
    );
}
