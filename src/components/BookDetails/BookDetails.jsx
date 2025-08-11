
import { useLoaderData, useParams } from 'react-router-dom';

const BookDetails = () => {
  const bookDetails = useLoaderData();
const { book_id } = useParams();
    const singleBook = bookDetails.find((book) => String(book.id) === book_id);
    console.log("Matched Book:", singleBook);
    
    return (
      <div>
        <h2>Book Details : </h2>
      </div>
    );
};

export default BookDetails;