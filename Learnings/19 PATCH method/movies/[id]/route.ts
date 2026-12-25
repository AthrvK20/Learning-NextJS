import { error } from 'console';
import { movies } from '../db';

// Backend Dynamic Route: GET
export async function GET(
    _req: Request,
    { params }: { params: { id: string } },
) {
    const { id } = await params;

    const movie = movies.find((m) => m.id === +id);

    return movie
        ? new Response(JSON.stringify(movie))
        : new Response('Movie Not Found', { status: 404 });
}

// Dynamic Route: PATCH

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    const movieId = +id;

    // Check if movie exists
    const movie = movies.find((m) => m.id === movieId);

    if (!movie) {
        return new Response(JSON.stringify({ error: 'Movie Not Found' }), {
            status: 404,
        });
    }

    try {
        const updatedMovie = await req.json();

        // Find the index of the movie
        const index = movies.findIndex((m) => m.id === movieId);
        console.log(index);

        if (!movie) {
            return new Response(JSON.stringify({ error: 'Movie Not Found' }));
        }

        // Update the movie
        movies[index] = { ...movie, ...updatedMovie };

        return new Response(JSON.stringify(movies[index]), { status: 200 });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Failed to parse JSON' }), {
            status: 400,
        });
    }
}
