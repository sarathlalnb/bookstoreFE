import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { getAllBooks } from "../services/AllApi";

const Book = () => {

  const [token, setToken] = useState(null)
  const [data, setData] = useState([])

  const [copyData, setCopyData] = useState([])

  const [searchkey, setSearchkey] = useState('')

  const [allCategory, setAllcategory] = useState([])

  useEffect(() => {
    let tkn = localStorage.getItem('token')
    if (tkn) {
      setToken(tkn)
      getData()
    }
  }, [searchkey])


  const getData = async () => {
    try {
      let ApiResponse = await getAllBooks(searchkey)
      if (ApiResponse.status == 200) {
        setData(ApiResponse.data)
        setCopyData(ApiResponse.data)

        let categoryArray = ApiResponse.data.map((eachBook) => eachBook.category)
        // console.log(categoryArray)

        let dummyCat = []

        categoryArray.forEach((eachCategory) => {
          if (!dummyCat.includes(eachCategory)) {
            dummyCat.push(eachCategory)
          }
        })

        setAllcategory(dummyCat)


      } else {
        alert(ApiResponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
      alert("something went wrong while getting data")
    }
  }

  const filterAccCat = (cat) => {

    setData(copyData.filter((eachBook) => eachBook.category == cat))


  }

  return (
    <>
      <Header />

      {
        token ? <>
          <div className="text-center p-5 ">
            <h1 className="text-3xl">Collections</h1>
            <div className="p-2 flex gap-0 justify-center">
              <input
                onChange={(e) => setSearchkey(e.target.value)}
                className="p-2  border w-80 rounded-s-2xl"
                type="text"
                placeholder="search"
              />
              <button className="bg-blue-900  text-white rounded-e-2xl  hover:bg-blue-700  hover:text-white cursor-pointer  p-2.5">
                Search
              </button>
            </div>
          </div>

          <div className="p-5">
            <div className="grid md:grid-cols-[1fr_4fr] p-5">
              <div className="p-2 ">
                <div>
                  <h1 className="text-2xl p-1">Filters</h1>
                </div>
                <div>
                  {
                    allCategory?.length > 0 && <div>
                      <div >
                        <input onClick={getData} name="cat" id="all" type="radio" />
                        <label className="text-1xl" htmlFor="all">
                          All
                        </label>
                      </div>
                      {
                        allCategory?.map((eachCat, index) => (

                          <div >
                            <input onClick={() => filterAccCat(eachCat)} name="cat" id={index} type="radio" />
                            <label className="text-1xl" htmlFor={index}>
                              {eachCat}
                            </label>
                          </div>
                        ))
                      }
                    </div>
                  }

                </div>
              </div>
              <div className="p-2">
                {data?.length > 0 && (
                  <div  className="cardholder p-5 grid grid-cols-3 gap-y-10">
                    {data.map((eachBook, index) => (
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
                        <Link to={`${eachBook._id}/viewBook`}>View Book</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </> : <div>

          <h1 className="text-center text-red-600 text-3xl"> All Books can only be accessed for logged in users </h1>
          <div className="text-center">
            <Link className="text-blue-600 underline" to={'/login'}>Click here to login</Link>

          </div>

          <div className="flex justify-center">
            <img src="https://cdn-icons-gif.flaticon.com/17905/17905764.gif" alt="" />
          </div>

        </div>
      }

    </>
  );
};

export default Book;