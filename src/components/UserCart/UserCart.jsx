import React from 'react';

const UserCart = ({user}) => {
    const { idMeal, strMeal, strMealThumb } = user;
    return (
        <div>
            <div>
                <h3>food Number: {idMeal}</h3>
                <h1>Food Name: {strMeal}</h1>
                <img className='max-w-40 h-auto' src={strMealThumb} alt="" />
            </div>
        </div>
    );
};

export default UserCart;