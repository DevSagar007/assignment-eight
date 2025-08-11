import React from 'react';
import { Link } from 'react-router-dom';

const Book = ({ book }) => {
    
    return (
      <div className="border border-[#ddd] p-6 rounded-2xl">
        <div className="bg-[#F3F3F3] px-8 py-8 rounded-2xl">
          <Link to={`/book/${book.id}`}>
            <img className="text-center mx-auto" src={book.image} alt="" />
          </Link>
        </div>
        <div className="flex mt-5 mb-3">
          {book.tags.map((tag, index) => (
            <span
              className="bg-[#F4FCF3] text-[#23BE0A] px-4 py-2 rounded-full mr-2"
              key={index}
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold">
          <Link to={`/book/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="text-[#666] border-b border-dashed border-[#ddd] p-2">
          ${book.author}
        </p>
        <div className="flex mt-5">
          <span className="font-bold">${book.category}</span>
          <span className="ml-auto">${book.price}</span>
        </div>
      </div>
    );
};

  export default Book;