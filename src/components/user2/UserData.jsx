import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';
import UseDetails2 from '../UserDetails2/UseDetails2';
import { Navigate } from 'react-router';

const UserData = ({userdata}) => {
    const {id, name, email, phone} = userdata;

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());


    const [showInfo, setShowInfo] = useState(false);
    const [visitHome, setVistiHome] = useState(false);

// sorto sapekke onno page a niya jowa 
if(visitHome){
   return <Navigate to= '/'></Navigate>
}

    return ( 
        <div className='border-2 border-red-600 rounded p-6'>
            <h1 className='text-2xl'>name: {name}</h1>
            <h1 className='py-4'>email: {email}</h1>
            <h1>phone: {phone}</h1>
            <Link className='bg-green-300 ' to={`/user2/${id}`}>Show details</Link>
            <button className='ml-4 bg-blue-200' onClick={()=> setShowInfo(!showInfo)}> {showInfo ? 'hide' : 'show'} info</button>

             <button onClick={()=>setVistiHome(true)} className='bg-fuchsia-300 ml-3'>Visit Home</button>
            {
                showInfo && <Suspense fallback={<span>loading...</span>}>
                   <UseDetails2 userPromise={userPromise}></UseDetails2>
                </Suspense>
            }
        </div>
    );
};

export default UserData;