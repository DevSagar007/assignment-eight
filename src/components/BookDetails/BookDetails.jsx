import { useLoaderData, useParams } from "react-router-dom";

const BookDetails = () => {
  const bookDetails = useLoaderData();
  const { book_id } = useParams();
  const singleBook = bookDetails.find((book) => String(book.id) === book_id);
  console.log("Matched Book:", singleBook);

  return (
    <div className="py-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-12">
          <div className="col-span-6">
            <img className="h-[564px]" src={singleBook.image} alt="" />
          </div>
          <div className="col-span-6">
            <h1 className="text-4xl font-bold">{singleBook.title}</h1>
            <p>{singleBook.author}</p>
            <p className="mt-5">{singleBook.divcategory}</p>
            <p>
              <b>Review :</b> Sit amet consectetur. Interdum porta pulvinar non
              sit aliquam. Aenean pulvinar blandit vel non enim elementum
              penatibus pellentesque ac. Nec accumsan euismod nulla adipiscing
              lectus. Morbi elementum a auctor erat diam tellus. Fermentum
              faucibus nulla enim ornare. Id neque neque pretium enim platea
              urna non dictum. Faucibus dignissim ridiculus nibh tristique massa
              non.
            </p>
            <div className="mt-5">
              {singleBook.tags.map((tag, index) => (
                <spa
                  key={index}
                  n
                  className="bg-[#F4FCF3] text-[#23BE0A] px-4 py-2 rounded-full mr-2"
                >
                  {tag}
                </spa>
              ))}
            </div>
          </div>
        </div>
        x
      </div>
    </div>
  );
};

export default BookDetails;
