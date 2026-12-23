import React from 'react';

const UserId = async ({ params }: { params: Promise<{ userId: string }> }) => {
    const { userId } = await params;
    console.log(userId);

    return <div>User Profile: {userId}</div>;
};

export default UserId;
