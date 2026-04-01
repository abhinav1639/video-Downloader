
import { NextResponse, NextRequest } from 'next/server'
import { Resend } from 'resend';
import { GenerateNewotp } from '@/app/_components/GenerateNewotp';
import { prisma } from '@/configs/prisma.config';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req)  {
    const {email, password} = await req.json();
    if(!email){
        return NextResponse.json({message: "Email is required"}, {status: 400});
    }
    // Here you can integrate with your email service to send the OTP
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email: email },
        });

        if(existingUser){
          return NextResponse.json({message: "Email already exists"}, {status: 400});
        }

        const salt =await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt)
        // save otp to database
        const otpSalt = await bcrypt.genSalt(6);
        const hashedOtp = await bcrypt.hash(otp, otpSalt);
    
      const otp = GenerateNewotp();
      const { data, error } = await resend.emails.send({
        from: "Your App <onboarding@resend.dev>",
        to: email,
        subject: `Thankyou for signing up! This is your OTP + ${otp}, `,
        html: '<strong>It works!</strong>',
      });

      
      console.log("resend data", data);


      // const saveOtpToDatabase = async (email,otp)=>{
        //check email alredy exists
      

       const user = await prisma.user.create({data:{
          email : email,
          password: hashedPassword,
          otp: hashedOtp
        
        }})
      

    
      if (error) {
        return NextResponse.json({message: "Error sending email"}, {status: 500});
      }
      return NextResponse.json({message: "OTP sent successfully", user}, {status: 200});


        
    } catch (error) {
        
        return NextResponse.json({message: "Error sending email"}, {status: 500});
    }
    
}