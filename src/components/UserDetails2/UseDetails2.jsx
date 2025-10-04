import React, { use } from 'react';

const UseDetails2 = ({userPromise}) => {
    const users = use(userPromise);
  //  console.log(users);

  const {name, username} = users;
    
    return (
        <div className='mt-4 border-2 p-3'>
            <h1>name : {name}</h1>
            <h1>username : {username}</h1>
        </div>
    );
};

export default UseDetails2;