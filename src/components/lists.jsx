import React from 'react';

const Lists = ({key,prev}) => {
    return (
        
        <li>
            <a className='mr-4' href={prev.path} key={key}>{prev.name}</a>
        </li>
    );
};

export default Lists;