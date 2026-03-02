import axiosConfig from "./AxiosConfig";
import { BaseUrl } from "./BaseUrl";

const appendToken = () => {
  let token = localStorage.getItem("token");
  let header = {
    Authorization: `Bearer ${token}`,
  };
  console.log(header);
  return header;
};

const appendTokenWithMult = () => {
  let token = localStorage.getItem("token");
  let header = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "multipart/form-data",
  };
  return header;
};

export const registerUser = async (reqBody) => {
  return await axiosConfig("post", `${BaseUrl}/registerUser`, reqBody);
};

export const loginUser = async (reqBody) => {
  return await axiosConfig("post", `${BaseUrl}/loginUser`, reqBody);
};

export const googleLogin = async (reqBody) => {
  return await axiosConfig("post", `${BaseUrl}/googleLogin`, reqBody);
};

export const addBook = async (reqBody) => {
  return await axiosConfig(
    "post",
    `${BaseUrl}/addBook`,
    reqBody,
    appendTokenWithMult(),
  );
};

export const getLimitedBooks = async () => {
  return await axiosConfig("get", `${BaseUrl}/getLimitedBooks`);
};

export const getAllBooks = async (searchkey) => {
  return await axiosConfig("get", `${BaseUrl}/getAllBooks/?searchkey=${searchkey}`, "", appendToken());
};

export const getSingleBook = async(id)=>{
  return await axiosConfig('get',`${BaseUrl}/${id}/getSingleBook`,"",appendToken())
}


export const getUserDetails = async()=>{
  return await axiosConfig('get',`${BaseUrl}/getUserDetails`,"",appendToken())
}

export const updateUser =async(id,reqBody)=>{
    return await axiosConfig('put',`${BaseUrl}/${id}/updateUser`,reqBody,appendTokenWithMult())
} 


export const makePayment = async(id)=>{
  return await axiosConfig('patch',`${BaseUrl}/${id}/makepayment`,"",appendToken())
}