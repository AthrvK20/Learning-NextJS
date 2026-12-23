const Project = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
    const { slug } = await params;

    return (
        <div>
            <ul className="list-disc pl-5">
                {slug.map((s) => (
                    <li key={s}>{s}</li>
                ))}
            </ul>
        </div>
    );
};

export default Project;
