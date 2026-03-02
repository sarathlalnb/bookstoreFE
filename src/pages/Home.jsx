import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import { getLimitedBooks } from "../services/AllApi";


const Home = () => {

  const [data, setData] = useState([])

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
    try {
      let Apiresponse = await getLimitedBooks()
      if (Apiresponse.status == 200) {
        setData(Apiresponse.data)
      } else {
        alert(Apiresponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <Header />

      <div id="home">
        <div className="text-white font-bold flex flex-col text-center p-45 ">
          <h1 className="text-6xl">Wonderful Gifts</h1>
          <h4 className="text-2xl mt-3">
            Give Your family and friends a book{" "}
          </h4>
          <div className="relative">
            <input
              className="w-120 rounded-3xl font-light p-3 mt-10 bg-white text-gray-900"
              type="text"
              placeholder="Search Books"
            />
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              // serch icon
              className="-translate-x-10 text-blue-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <h4 className="text-2xl mt-5 mb-2">NEW ARRIVALS</h4>
        <h3 className="text-3xl">Explore Our Latest Collection</h3>
      </div>
      {
        data?.length > 0 && <div className="grid grid-cols-3 mt-3">
          {
            data?.map((eachBook) => (
              <div className="text-2xl text-center mx-40 border p-2">
                <img
                  className="w-full"
                  src={eachBook?.imgURL}
                  alt=""
                />
                <h2>{eachBook?.title}</h2>
                <h2>{eachBook?.abstract}</h2>
                <h2>${eachBook?.price}</h2>
              </div>
            ))
          }
        </div>
      }
      <div className="text-center">
        <button className="px-6 py-3 bg-blue-950 text-white font-bold mt-5 mb-15  hover:bg-white hover:text-blue-950 cursor-pointer border-2 border-transparent hover:border-indigo-950">
          Explore More
        </button>
      </div>

      <div className="flex justify-between px-40">
        <div className="w-1/2 text-center">
          <h6>FEATURED AUTHORS</h6>
          <h5 className="text-2xl">Captivates with every word</h5>
          <p className="text-justify mt-6">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
            fuga nostrum illum distinctio eum quidem recusandae soluta aliquam
            laboriosam odit quas, nam molestias fugiat culpa rem nulla iste?
            Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing
            elit. Sunt earum possimus accusantium necessitatibus id neque soluta
            quibusdam explicabo laborum? Deserunt vel quia voluptates dicta
            incidunt illo fuga pariatur sequi error.
          </p>
          <p className="text-justify mt-5">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
            fuga nostrum illum distinctio eum quidem recusandae soluta aliquam
            laboriosam odit quas, nam molestias fugiat culpa rem nulla iste?
            Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing
            elit. Sunt earum possimus accusantium necessitatibus id neque soluta
            quibusdam explicabo laborum? Deserunt vel quia voluptates dicta
            incidunt illo fuga pariatur sequi error.
          </p>
        </div>
        <div className="px-10 py-10">
          <img
            src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
            alt=""
          />
        </div>
      </div>

      <div className="text-center px-40">
        <h4 className="text-2xl mt-5 mb-2">TESTIMONIALS</h4>
        <h3 className="text-3xl">See What Others Are Saying</h3>

        <div className="flex justify-center mt-7 mb-3">
          <img
            id="Cimg"
            src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
            alt=""
          />
        </div>
        <h3 className="text-center text-2xl">Treesa Joseph</h3>
        <p className="text-justify mt-5 mb-10 ">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore
          perspiciatis porro eveniet. Optio necessitatibus provident autem, quam
          qui, dicta molestiae quis quia deleniti aliquam magnam temporibus
          mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Consequuntur, deserunt optio eum dolorum iure
          consectetur quia facilis porro modi placeat ea quis explicabo maxime
          voluptatum unde animi nemo aperiam quos!
        </p>
      </div>

    </>
  );
};

export default Home;