const User = async () => {
    // Simulating Page Taking Time To Load
    await new Promise((resolve) =>
        setTimeout(() => {
            resolve('Content Loading...');
        }, 4000),
    );

    return (
        <div>
            <h1>User Page</h1>
        </div>
    );
};

export default User;
