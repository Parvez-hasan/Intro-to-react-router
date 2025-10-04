import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
    const post = useLoaderData();
    const navigitve = useNavigate();

    return (
        <div className='border-2 border-b-fuchsia-700 p-4'>
            <h3 className='text-2xl'>{post.title}</h3>
            <h3>{post.body}</h3>
            <button onClick={() => navigitve(-1)} className='bg-amber-300 p-3'>go beark</button>
       
        </div>
    );
};

export default PostDetails;