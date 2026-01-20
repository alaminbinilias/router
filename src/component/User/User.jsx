import React from 'react';
import { useLoaderData } from 'react-router';

const User = () => {

    const data=useLoaderData();
    console.log(data);


    return (
        <div>
            <h3>This is User Section</h3>
        </div>
    );
};

export default User;