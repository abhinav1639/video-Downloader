'use client'

import { GoogleAuth } from '@/app/_components/GoogleAuth.js'
import { Button } from '@/components/ui/button'
import { sendEmail } from '@/configs/Nodemailer'
import { Lock, LockKeyhole, Mail } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import axios from 'axios'

  import Link from 'next/link'

const Signup = () => {
  const [input, setInput] = useState({
    email: '',
    password: '',
    otp: '',
  })
  const [loading, setLoading] = useState(false)
  const [timer,setTimer]=useState(15)



  const handelChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    })
  }
  const signInWithGoogle = () => {
    // Google sign-in logic here
    GoogleAuth()
  }


  const sendotp = async () => {
    try {
       setLoading(true)
      const response = await axios.post('/api/send-otp', { email: input.email,password: input.password })
     
      console.log('OTP sent successfully:', response.data)
      setLoading(false)
    } catch (error) {
      console.log('Error sending OTP email:', error)
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center px-4 bg-grey-100 ">
      <div className="w-full max-w-md  rounded-xl shadow-lg p-6 grid gap-8 ">
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold">Create an account</h1>
        </div>

        <div className="relative flex items-center justify-between gap-3 border-2 rounded-xl  cursor-pointer bg-white ">
          <div>
            <Image src="/google.png" alt="logo" width={40} height={40} className="rounded-full" />
          </div>
          <div>
            <Button
              className="text-md hover:bg-white bg-white cursor-pointer text-black-500"
              onClick={signInWithGoogle}
            >
              Sign in with Google
            </Button>
          </div>
        </div>
        <div className="flex items-center relative  gap-3">
          <div className="absolute p-3">
            <Mail size={20} />
          </div>
          <input
            type="text"
            placeholder="Email"
            value={input.email}
            name="email"
            onChange={handelChange}
            className="border-2  border-gray-400 focus:border-black rounded-xl px-10 w-full h-10 "
          />
        </div>
        <div className="flex relative items-center gap-3">
          <div className="absolute p-3">
            <LockKeyhole size={20} />{' '}
          </div>
          <input
            type="password"
            placeholder="Password"
            value={input.password}
            name="password"
            onChange={handelChange}
            className="border-2 rounded-xl  border-gray-400 focus:border-black px-10 w-full h-10"
          />
        </div>
        <div className="flex items-center justify-between gap-2 w-full mb-2">
          <div className="flex relative  items-center g-4  ">
            <input
              type="password"
              placeholder="Verification code"
              value={input.otp}
              name="otp"
              className="px-10 border-2 border-gray-400 focus:border-black rounded-xl w-full h-10"
              onChange={handelChange}
            />
            <div className="absolute px-3">
              <Lock size={20} />
            </div>
          </div>
          {input.email.length < 6 ||  input.password.length < 8 ?(
              <Button disabled
            variant="outline"
            className="p-5 text:md cursor-pointer border-2  bg-blue-100 text-blue-500 text-md"
            onClick={sendotp}
          >
            Get Code
          </Button>
          ) :
            <Button 
            variant="outline"
            className="p-5 text:md cursor-pointer border-2  bg-blue-100 text-blue-500 text-md"
            onClick={sendotp}
          >
            Get Code
          </Button>
          }
        </div>

        
        
        
        <Button className="p-5 text:md cursor-pointer">Sign up</Button>
        <div className="text-black">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
        <div className="text-center ">
          <h4 className="text-black ">
            Already have an account?
            <span className="text-blue-600 cursor-pointer text-md"><Link href={'/Login'}>Log in</Link></span>
          </h4>
        </div>
      </div>
    </div>
  )
};

export default Signup ;
