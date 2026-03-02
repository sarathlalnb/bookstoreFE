import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { toast } from "react-toastify";
import { getAllBooks } from "../../services/AllApi";

const AdminBooks = () => {
  const [showBooks, setShowBooks] = useState(true);

  const [showUsers, setShowUsers] = useState(false);
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await getAllBooks("");
      if (apiResponse.status == 200) {
        setBookData(apiResponse.data);
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong");
    }
  };

  return (
    <>
      <AdminHeader />

      <div className="grid grid-cols-[1fr_3fr]">
        <AdminSideBar />

        <div>
          <div className="flex justify-center mt-10 gap-3">
            <button
              onClick={() => {
                setShowBooks(true);
                setShowUsers(false);
              }}
              className="bg-amber-600 p-2 rounded"
            >
              Books
            </button>

            <button
              onClick={() => {
                setShowBooks(false);
                setShowUsers(true);
              }}
              className="bg-amber-600 p-2 rounded"
            >
              Users
            </button>
          </div>

          {showBooks && <div>    {bookData?.length > 0 && (
                  <div  className="cardholder p-5 grid grid-cols-3 gap-y-10">
                    {bookData.map((eachBook, index) => (
                      <div key={index} className="card p-3">
                        <div className="imgContainer">
                          <img
                            className="cardImage rounded-xl"
                            src={eachBook?.imgURl}
                            alt="bookImg"
                          />
                        </div>

                        <div className="text-center">
                          <h1 className="font-bold p-2">{eachBook?.title}</h1>
                          <div className="cardTextConatiner max-h-20 w-70 text-center p-2">
                            <h1 className="">{eachBook?.abstract}</h1>
                          </div>
                          <h1 className="p-2">
                            <span className="font-bold ">&#8377; </span>
                            {eachBook?.price}
                          </h1>
                        </div>
                        
                      </div>
                    ))}
                  </div>
                )} </div>}
          {showUsers && <div> Show users </div>}
        </div>
      </div>
    </>
  );
};

export default AdminBooks;
