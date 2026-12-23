const Project = async ({ params }: { params: Promise<{ all: string[] }> }) => {
    const { all } = await params;

    return (
        <div>
            <h1>Projects {all}</h1>
            <div>
                All Routes
                <ul className="list-disc pl-5">
                    {all.map((a) => (
                        <li key={a}>{a}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Project;
