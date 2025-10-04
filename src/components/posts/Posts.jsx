import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../post/Post';

const Posts = () => {
    const posts = useLoaderData();
    return (
        <div>
            <h1>my all posts : {posts.length}</h1>

            <div>
                {
                    posts.map(post => <Post key={post.post.id} post={post={post}}></Post>)
                }
            </div>
        </div>
    );
};

export default Posts;