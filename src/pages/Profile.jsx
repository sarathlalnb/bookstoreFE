import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { faFontAwesome } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { addBook, getUserDetails, updateUser } from "../services/AllApi";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { toast } from "react-toastify";

const Profile = () => {
  const [openModal, setOpenModal] = useState(false);

  const [showSellBook, setShowSellBook] = useState(true);
  const [showBookStatus, setShowBookStatus] = useState(false);
  const [showPurchase, setShowPurchase] = useState(false);

  const [preview, setPreview] = useState(
    "https://cdn.dribbble.com/userupload/10666001/file/original-a8398c0483a56562a27189e504d08f67.png?resize=400x0",
  );

  const [previewList, setPreviewList] = useState([]);

  const [proPicPreview, setProPicPreview] = useState(
    "https://img.freepik.com/premium-vector/profile-icon-vector-image-can-be-used-ui_120816-260932.jpg?semt=ais_user_personalization&w=740&q=80",
  );

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: 0,
    imgURL: "",
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    ISBN: "",
    category: "",
    uploadedImages: [],
  });
  const [userDetails, setUserDetails] = useState({});

  const [currentPswd, setCurrentPswd] = useState("");
  const [currentPswdInput, setcurrentPswdInput] = useState("");

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      let apiResponse = await getUserDetails();

      if (apiResponse.status == 200) {
        setUserDetails(apiResponse.data);
        setCurrentPswd(apiResponse.data.password);
      } else {
        toast(apiResponse.response.data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  const onEditClick = async () => {
    try {
      if (currentPswd == currentPswdInput) {
        // proceed to apicall
        let reqBody = new FormData()

        for (const key in userDetails) {

          reqBody.append(key, userDetails[key])

        }

        let apiResponse = await updateUser(userDetails._id, reqBody)

        if (apiResponse.status == 200) {
          toast.success("updated")
        } else {
          toast.error(apiResponse.response.data.message)
        }
      } else {
        toast.error("password Mismatch");
      }
    } catch (error) {
      toast.error(error);
    }
  };

  const onImageChange = (e) => {
    console.log();

    setBookData({
      ...bookData,
      uploadedImages: [...bookData.uploadedImages, e.target.files[0]],
    });

    let urlPath = URL.createObjectURL(e.target.files[0]);
    console.log(urlPath);
    setPreview(urlPath);
    setPreviewList([...previewList, urlPath]);
  };

  const onSubmitClick = async () => {
    try {
      let reqBody = new FormData();

      for (let key in bookData) {
        if (key != "uploadedImages") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.uploadedImages.forEach((eachImage) => {
            reqBody.append("uploadedImages", eachImage);
          });
        }
      }

      let apiResponse = await addBook(reqBody);
      if (apiResponse.status == 201) {
        alert("successfully added");
      } else {
        alert(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onProPicChange = (e) => {
    let urlPath = URL.createObjectURL(e.target.files[0]);

    setProPicPreview(urlPath);

    setUserDetails({ ...userDetails, proPic: e.target.files[0] })
  };

  return (
    <>
      <Header />

      <div className="bg-gray-900 relative h-50">
        <div
          className="absolute -bottom-25 ms-20
                  w-55 h-55
                  rounded-full bg-white p-3
                  flex items-center justify-center"
        >
          <img
            className="w-full h-full rounded-full object-cover"
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile pic"
          />
        </div>
      </div>

      <div className="mt-30 ms-10 mx-auto md:ms-20 me-10 md:me-20">
        <div className="flex justify-between">
          <div className="flex items-center mb-5 gap-2">
            <h1 className="font-semibold text-3xl">{userDetails?.userName}</h1>
            <div
              className="bg-blue-500 rounded-full
                w-6 h-6
                flex items-center justify-center
                border-2 border-white mt-2"
            >
              <FontAwesomeIcon icon={faCheck} className="text-white text-xs" />
            </div>
          </div>

          <button
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2
             px-3 h-10
             rounded-lg
             border border-blue-500
             text-blue-500
             hover:bg-blue-500 hover:text-white
             transition"
          >
            <FontAwesomeIcon icon={faPenToSquare} />
            Edit
          </button>
        </div>
        <p className="leading-relaxed text-justify">{userDetails?.bio}</p>

        <div className="flex justify-center gap-2 mt-5">
          <button
            onClick={() => {
              setShowSellBook(true);
              setShowBookStatus(false);
              setShowPurchase(false);
            }}
            className="text-blue-500 px-3 py-2 border cursor-pointer"
          >
            Sell Book
          </button>
          <button
            onClick={() => {
              setShowSellBook(false);
              setShowBookStatus(true);
              setShowPurchase(false);
            }}
            className="text-blue-500 px-3 py-2 border cursor-pointer"
          >
            Book Status
          </button>
          <button
            onClick={() => {
              setShowSellBook(false);
              setShowBookStatus(false);
              setShowPurchase(true);
            }}
            className="text-blue-500 px-3 py-2 border cursor-pointer"
          >
            Purchase History
          </button>
        </div>

        {showSellBook && (
          <div className="bg-gray-500 p-3 mt-5 rounded-md">
            <h1 className="text-center text-2xl">Book details</h1>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="grid ">
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, title: e.target.value })
                  }
                  value={bookData.title}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Title"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, author: e.target.value })
                  }
                  value={bookData.author}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Author"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, noOfPages: e.target.value })
                  }
                  value={bookData.noOfPages}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="No. of Pages"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, imgURL: e.target.value })
                  }
                  value={bookData.imgURL}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="image URL"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, price: e.target.value })
                  }
                  value={bookData.price}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Price"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, discountPrice: e.target.value })
                  }
                  value={bookData.discountPrice}
                  className="bg-white px-3 py-2 rounded-md  mt-2"
                  type="text"
                  placeholder="Discount Price"
                />
                <textarea
                  onChange={(e) =>
                    setBookData({ ...bookData, abstract: e.target.value })
                  }
                  value={bookData.abstract}
                  placeholder="Abstract"
                  rows="4"
                  className=" px-3 py-1 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 mt-2"
                />
              </div>
              <div className="grid">
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, publisher: e.target.value })
                  }
                  value={bookData.publisher}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="Publisher"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, language: e.target.value })
                  }
                  value={bookData.language}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="Language"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, ISBN: e.target.value })
                  }
                  value={bookData.ISBN}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="ISBN"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, category: e.target.value })
                  }
                  value={bookData.category}
                  className="bg-white px-3 py-2 rounded-md mt-2"
                  type="text"
                  placeholder="Category"
                />

                <label htmlFor="imgU">
                  <input
                    onChange={(e) => onImageChange(e)}
                    hidden
                    type="file"
                    name=""
                    id="imgU"
                  />
                  <img className="h-50 mt-4" src={preview} alt="" />
                </label>

                {previewList.length > 0 && (
                  <div className="flex mt-2 gap-3">
                    {previewList.map((eachPreview) => (
                      <img className="w-25" src={eachPreview} alt="" />
                    ))}

                    {previewList.length < 3 && (
                      <label htmlFor="abc">
                        <input
                          onChange={(e) => onImageChange(e)}
                          hidden
                          type="file"
                          name=""
                          id="abc"
                        />
                        <img
                          className="w-20"
                          src="https://cdn-icons-png.flaticon.com/256/4604/4604818.png"
                          alt=""
                        />
                      </label>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-center mt-3 gap-3">
              <button className="bg-orange-600 px-3 py-2 rounded-md">
                Reset
              </button>
              <button
                onClick={onSubmitClick}
                className="bg-green-600 px-3 py-2 rounded-md"
              >
                Submit
              </button>
            </div>
          </div>
        )}
        {showBookStatus && <div>Show Book Status</div>}
        {showPurchase && <div>Show purchase</div>}
      </div>

      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Edit Profile</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <div className="text-center p-3">
              <div className="flex justify-center mb-3">
                <label htmlFor="pro">
                  <img
                    className="w-50 rounded-full"
                    src={proPicPreview}
                    alt=""
                  />
                  <input
                    onChange={(e) => onProPicChange(e)}
                    hidden
                    type="file"
                    name=""
                    id="pro"
                  />
                </label>
              </div>

              <div>
                <input
                  value={userDetails?.userName}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, userName: e.target.value })
                  }
                  type="text"
                  placeholder="Name"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                />
              </div>
              <div>
                <input
                  onChange={(e) => setcurrentPswdInput(e.target.value)}
                  type="password"
                  placeholder="Currrent Password"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                />
              </div>
              <div>
                <input
                  type="password"
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, password: e.target.value })
                  }
                  placeholder="New Password"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                />
              </div>
              <div>
                <textarea
                  value={userDetails?.bio}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, bio: e.target.value })
                  }
                  name="bio"
                  id="bio"
                  placeholder="Bio"
                  className="w-md rounded-sm px-4 py-3 mb-2 bg-gray-300 text-gray-600"
                  rows={3}
                ></textarea>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpenModal(false)}>Close</Button>
          <Button onClick={onEditClick}>Edit </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default Profile;
