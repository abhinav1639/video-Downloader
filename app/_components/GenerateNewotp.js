
import React from 'react'

export const GenerateNewotp = () => {
    const otp = Math.floor(Math.random()*1000000)
   
  return otp.toString()
};




