import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
  //  console.log(post.post);
    const {id,title} = post.post;

    //kuno nidesto jaigai jawar jonno ati use kora hoy

    const navigite = useNavigate();

   const handleNavigite = () => {
    navigite(`/posts/${id}`)
        // navigite('/user2')
        // navigite('/PostDetails')
    }
    return (
        <div className='border-2 border-amber-600 p-4'>
            
            <p>{title}</p>
            <Link to={`/posts/${id}`}>
            <button className='bg-blue-400 p-3'>Show details</button>
            <button onClick={handleNavigite} className='bg-red-400 p-3'> details of: {id}</button>
            
            </Link>
        </div>
    );
};

export default Post;