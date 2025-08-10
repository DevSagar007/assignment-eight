import React from 'react';
import { Link } from 'react-router-dom';
import heroThumb from '../../../public/assets/images/hero-book.png';

const Banner = () => {
    return (
      <>
        <div className="mt-12">
          <div className="container mx-auto">
            <div className="bg-[#F3F3F3] px-16 py-16 rounded-3xl">
              <div className="grid grid-cols-12">
                <div className="col-span-6">
                  <div className="">
                    <h1 className="text-7xl font-bold">
                      Books to freshen up your bookshelf
                    </h1>
                    <div className="mt-12">
                      <Link className="btn btn-primary" to="/">
                        View The List
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-span-6">
                  <div className="mx-auto">
                    <img src={heroThumb} alt="Hero Book" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
};

export default Banner;