import { faUserAlt } from '@fortawesome/free-regular-svg-icons/faUserAlt'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { googleLogin, loginUser, registerUser } from '../services/AllApi'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'




const Auth = ({ isFromRegister }) => {

  const {token,saveToken} = useContext(AuthContext)


  // Returns a function that lets you navigate programmatically in the browser in response to user interactions or effects.
  const navigate = useNavigate()

  const [userData, setUserData] = useState({
    userName: "",
    password: "",
    email: ""
  })

  const onRegisterClick = async () => {
    try {

      if (userData.userName == "" || userData.password == "" || userData.email == "") {
        alert("please fill the form")
      } else {
        let apiResponse = await registerUser(userData)
        console.log(apiResponse)
        if (apiResponse.status == 201) {
          toast.success('Successfully Registered')
          navigate("/login")
        } else {
          toast.error(apiResponse.response.data.message)
        }
      }


    } catch (error) {
      console.log(error)
    }
  }


  const onLoginClick = async () => {
    try {

      if (userData.email == "" || userData.password == "") {
        alert("please fill the form")
      } else {
        let apiResponse = await loginUser(userData)
        console.log(apiResponse)
        if (apiResponse.status == 200) {
          let token = apiResponse.data.token
          // localStorage.setItem('token', token)
          saveToken(token)
          toast.success('Successfully Loggedin')

          if (apiResponse.data.isAdmin == true) {
            navigate('/admin')
          } else {
            navigate('/')
          }


        } else {
          toast.error(apiResponse.response.data.message)
        }

      }

    } catch (error) {
      console.log(error)
    }
  }

  const decodeToken = async (googleToken) => {
    console.log(googleToken)
    const decoded = jwtDecode(googleToken);
    console.log(decoded)

    let userName = decoded.name
    let email = decoded.email
    let proPic = decoded.picture

    let payload = { userName, email, proPic }

    let apiResponse = await googleLogin(payload)

    if (apiResponse.status == 200) {
      let token = apiResponse.data.token
      // localStorage.setItem('token', token)
      saveToken(token)
      toast.success('Successfully loggedin')
      navigate('/')
    } else {
      toast.error(apiResponse.response.data.message)
    }


  }

  return (
    <div>

      <div id='loginBG' className='flex justify-center items-center' >
        <div id="box2" className='bg-gray-800 p-5' >
          <h1 className="text-3xl text-center text-white font-bold">
            BOOK STORE
          </h1>
          <div className='text-center mt-3'>
            <FontAwesomeIcon className='text-white text-2xl border-2  border-white rounded-full p-2' icon={faUserAlt} />

            {
              isFromRegister ? <h1 className="text-xl text-center mt-3 text-white font-bold">
                Register
              </h1> : <h1 className="text-xl text-center mt-3 text-white font-bold">
                Login
              </h1>
            }

            {
              isFromRegister && <input

                onChange={(e) => setUserData({ ...userData, userName: e.target.value })}

                placeholder='User Name' type="text" className='bg-white w-75 mt-5 p-2 rounded text-black' />
            }

            <input

              onChange={(e) => setUserData({ ...userData, email: e.target.value })}

              placeholder='Email Id' type="text" className='bg-white w-75 mt-2 p-2 rounded text-black' />
            <input

              onChange={(e) => setUserData({ ...userData, password: e.target.value })}

              placeholder='Password' type="password" className='bg-white w-75 mt-2 p-2 rounded text-black' />

            {
              isFromRegister ? <button onClick={onRegisterClick} className="bg-green-700 w-75 text-white rounded mt-3 p-2">Register </button> : <button
                onClick={onLoginClick}
                className="bg-green-700 w-75 text-white rounded mt-3 p-2">Login </button>
            }



            <h6 className='text-white'>--------------------or--------------------</h6>

            <GoogleLogin
              onSuccess={credentialResponse => {

                decodeToken(credentialResponse.credential)

              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />


            {
              isFromRegister ? <Link to={'/login'} className='text-white mt-3'>Are you a existing user ? Login </Link> : <Link to={'/register'} className='text-white mt-3'>Are you a New User ? Register</Link>
            }



          </div>
        </div>

      </div>

    </div>
  )
}

export default Auth