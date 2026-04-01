// "use client"

// import { auth } from '@/configs/Firebaseconfig'
// import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
// import React from 'react'

// const GoogleAuth = ({children}) => {
   
//     const handelGoogleSign=()=>{
//        const provider = new GoogleAuthProvider()
//         signInWithPopup(auth, provider)
//   .then((result) => {
//     // This gives you a Google Access Token. You can use it to access the Google API.
//     const credential = GoogleAuthProvider.credentialFromResult(result);
//     const token = credential.accessToken;
//     // The signed-in user info.
//     const user = result.user;
//     // IdP data available using getAdditionalUserInfo(result)
//     // ...
//   }).catch((error) => {
//     // Handle Errors here.
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     // The email of the user's account used.
//     const email = error.customData.email;
//     // The AuthCredential type that was used.
//     const credential = GoogleAuthProvider.credentialFromError(error);
//     // ...
//   });
//     }
//   return (
//     <div onClick={()=>handelGoogleSign}>{children}</div>
//   )
// }

// export default GoogleAuth


"use client";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from '@/configs/Firebaseconfig'
import React from "react";
import axios from "axios" ;
import { useRouter } from "next/navigation";

export async function GoogleAuth() {
  // const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
   const result=  await signInWithPopup(auth, provider);
  
    const user = result.user;
    console.log(user.displayName)
    try {
      const response = await axios.post('/api/google-signin',{
        name:user.displayName,
        email:user.email,
        photoUrl:user.photoURL,
      })
  
    } catch (error) {
      
    }
  // };

  // return <button onClick={loginWithGoogle}>login</button>;
}


// "use client";

// import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// import { auth } from "@/configs/Firebaseconfig";

// export const GoogleAuth = async () => {
//   try {
//     const provider = new GoogleAuthProvider();
//     const result = await signInWithPopup(auth, provider);

//     const user = result.user;
//     console.log("User:", user);

//     return user;
//   } catch (error) {
//     console.error("Google Sign-In Error:", error);
//   }
// };
