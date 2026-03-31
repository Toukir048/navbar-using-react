import { Menu } from 'lucide-react';
import React from 'react';
import Lists from './lists';

const navLinks = [
  {
    "id": 1,
    "name": "Home",
    "path": "/",
    "icon": "🏠"
  },
  {
    "id": 2,
    "name": "About",
    "path": "/about",
    "icon": "👤"
  },
  {
    "id": 3,
    "name": "Services",
    "path": "/services",
    "icon": "⚙️"
  },
  {
    "id": 4,
    "name": "Portfolio",
    "path": "/portfolio",
    "icon": "💼"
  },
  {
    "id": 5,
    "name": "Contact",
    "path": "/contact",
    "icon": "📞"
  }
]

const navbar = () => {
    return (
        <nav className='flex flex-row item-center justify-between w-[80%] mt-3 mx-auto'>
            
            <div className='flex flex-row items-center relative'>

                <img className='w-10 absolute bottom-3 -left-3' src="/src/assets/icons8-thunder-96.png" alt="logo-png" />
                <h1 className='text-2xl font-semibold '><span className='text-4xl text-red-500'>T</span>hunder</h1>
            </div>
            <ul className='hidden md:flex flex-row items-center justify-center'>
                {
                    navLinks.map(prev =>(
                     <Lists key={prev.id} prev={prev}></Lists>
                    ))
                }
            </ul>
            <button className='hidden md:flex btn btn-info btn-outline '>Login</button>
            <Menu size={30} className='mt-1 md:hidden' />
        </nav>
    );
};

export default navbar;