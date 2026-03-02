import {
    faFacebook,
    faInstagram,
    faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import logoImg from "../assets/logoBookstore.jpg";
import { Link } from "react-router-dom";
import { Dropdown, DropdownDivider, DropdownItem } from "flowbite-react";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
    const { token, removeToken } = useContext(AuthContext);

    // const [token, setToken] = useState(null)

    // useEffect(() => {
    //     setToken(localStorage.getItem('token'))
    // }, [])

    return (
        <div>
            <div className="flex  justify-between items-center">
                <img className="w-25" src={logoImg} alt="" />

                <h1 className="text-3xl  font-bold">Book Store</h1>

                <div className="me-3 flex gap-4 items-center">
                    <FontAwesomeIcon icon={faInstagram} />
                    <FontAwesomeIcon icon={faXTwitter} />
                    <FontAwesomeIcon icon={faFacebook} />

                    {token ? (
                        <Dropdown
                            className="text-black px-3"
                            label={
                                <>
                                    <img
                                        className="w-10"
                                        src="https://png.pngtree.com/png-vector/20250512/ourmid/pngtree-default-avatar-profile-icon-gray-placeholder-vector-png-image_16213764.png"
                                        alt=""
                                    />
                                </>
                            }
                        >
                            <DropdownItem>
                                <Link to={"/profile"}>Profile</Link>
                            </DropdownItem>
                            <DropdownItem>
                                
                                <button onClick={removeToken}>Logout</button>
                                
                                </DropdownItem>
                        </Dropdown>
                    ) : (
                        <Link
                            to={"/login"}
                            className="border ms-3 p-2 rounded-full hover:bg-black hover:text-white cursor-pointer "
                        >
                            {" "}
                            <FontAwesomeIcon icon={faUser} /> LOGIN{" "}
                        </Link>
                    )}
                </div>
            </div>
            <div className="bg-black p-3 text-center">
                <ul className="flex justify-center gap-10 text-white font-bold">
                    <li>
                        <Link to={"/"}> Home</Link>
                    </li>
                    <li>
                        <Link to={"/book"}>Books</Link>
                    </li>
                    <li>
                        <Link to={"/contact"}>Contact</Link>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Header;
