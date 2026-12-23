const Project = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
    const { slug } = await params;

    return (
        <div>
            <h1>Product ID: {slug.join(', ')}</h1>
            <ul className="list-disc pl-5">
                {slug.map((s, index) => (
                    <li key={index}>{s}</li>
                ))}
            </ul>
        </div>
    );
};

export default Project;
