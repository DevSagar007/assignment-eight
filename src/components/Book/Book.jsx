import React from 'react';
import { Link } from 'react-router-dom';

const Book = ({ book }) => {
    const { title, id, image, tags, category, price, author } = book;
    console.log(book );
    
    return (
      <div className="border border-[#ddd] p-6 rounded-2xl">
        <div className="bg-[#F3F3F3] px-8 py-8 rounded-2xl">
          <Link>
            <img className="text-center mx-auto" src={image} alt="" />
          </Link>
        </div>
        <div className="flex mt-5">
          <p className="bg-[#F3F3F3] px-2 py-2 rounded-2xl">{category}</p>
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="text-xl font-bold">${author}</p>
      </div>
    );
};

export default Book;