'use client'

import { GoogleAuth } from '@/app/_components/GoogleAuth.js'
import { Button } from '@/components/ui/button'

import { Lock, LockKeyhole, Mail } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import axios from 'axios'

const Login = () => {
  const [input, setInput] = useState({
    email: '',
    password: '',
   
  })
  const [loading, setLoading] = useState(false)
 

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
          <h1 className="text-2xl font-bold">Login </h1>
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
           
            
          </div>
      
        </div>

        
        
        
        <Button className="p-5 text:md cursor-pointer">Login in</Button>
        <div className="text-black">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
        <div className="text-center ">
          <h4 className="text-black ">
            Forget password ?
            <span className="text-blue-600 cursor-pointer text-md">click here</span>
          </h4>
        </div>
      </div>
    </div>
  )
};

export default Login