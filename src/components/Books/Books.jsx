import React, { useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = () => {
  const [books, setBooks] = useState([]);
  
  useEffect(() => {
    fetch("assets/data/books.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <div>
      <div className="max-w-[1170px] mx-auto">
        <div className="max-w-[700px] mx-auto text-center">
          <div className="mt-12">
            <h2 className="text-5xl font-bold">Books: {books.length}</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {
            books.map((book) => <Book key={book.id} book={book}></Book>)
          }
        </div>
      </div>
    </div>
  );
};

export default Books;
