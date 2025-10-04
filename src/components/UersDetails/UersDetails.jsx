import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UersDetails = () => {

    const User2 = useLoaderData();
   // console.log(User2);
   
   const {name, website} = User2;

   const params = useParams();
   console.log(params.userId);
   

    return (
        <div>
            <h2>User data here</h2>

            <div className='bg-amber-100 p-6 text-2xl'>
                <h1>Name: {name}</h1>
                <h1>website: {website}</h1>
            </div>
        </div>
    );
};

export default UersDetails;