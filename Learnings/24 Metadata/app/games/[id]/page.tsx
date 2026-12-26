import { title } from 'process';

type GameProps = {
    params: Promise<{ id: string }>;
};

// Metadata for Dynamic Sites
export const generateMetadata = async ({ params }: GameProps) => {
    const { id } = await params;

    return {
        title: `Game: ${id}`,
    };
};

const Game = async ({ params }: GameProps) => {
    const { id } = await params;

    return (
        <div>
            <div>GameID: {id}</div>
        </div>
    );
};

export default Game;
