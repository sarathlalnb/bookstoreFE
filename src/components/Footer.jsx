import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
const Footer = () => {
  return (
    <div>
      <div className="flex justify-between p-5 bg-blue-950 text-white">
        <div className="w-1/3 p-5">
          <h3 className="text-2xl mb-3">ABOUT US</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate
            dolorem veniam deserunt quisquam eius ad hic maxime dicta ipsum nemo
            itaque necessitatibus quas nobis, illum voluptate, pariatur
            recusandae alias harum!
          </p>
        </div>
        <div className="w-1/3 p-5 pl-35">
          <h2 className="text-2xl mb-5">NEWSLETTER</h2>
          <h3>Stay updated with our latest trends</h3>
          <div>
            <input
              className="w-50  font-bold p-3 mt-10 bg-white text-gray-900"
              type="text"
              placeholder="Email ID"
            />
            <button className="bg-amber-300 p-3 text-black">
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
        <div className="w-1/3 p-5">
          <h2 className="text-2xl mb-5">FOLLOW US</h2>
          <h3>Let us be social</h3>
          <div className="flex items-center gap-2 mt-3 ">
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faXTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faLinkedin} />
          </div>
        </div>
      </div>
      <div className="bg-black text-white p-3 text-center">
        <p>
          Copyright © 2023 All rights reserved | This website is made with by 💛
          Amiya kiran
        </p>
      </div>
    </div>
  );
};

export default Footer;