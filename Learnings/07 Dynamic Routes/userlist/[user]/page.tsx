const User = async ({ params }: { params: Promise<{ user: string }> }) => {
    const { user } = await params;
    console.log(user);

    return (
        <div>
            <h1>Info About {user}</h1>
        </div>
    );
};

export default User;
