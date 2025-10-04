import React from 'react';
import { useLoaderData } from 'react-router';
import UserCart from '../UserCart/UserCart';

const Users = () => {
    const users = useLoaderData();
  //  console.log(users.meals);

    return (
        <div>
            <h2 className='text-center text-2xl font-bold'>This food product</h2>
            <div className='flex flex-col-3 flex-row-3 gap-4'>
                {
                    users.meals.map(user => <UserCart key={user.idMeal
                    } user={user}>
                    </UserCart>)
                }
            </div>
        </div>
    );
};

export default Users;