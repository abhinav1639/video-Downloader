// ""
// import { Resend } from 'resend';

// const resend = new Resend(process.env.NEXT_PUBLIC_NODEMAILER_API_KEY);
// import {GenerateNewotp} from '@/app/_components/GenerateNewotp';


// export async function sendEmail () {
//   const otp = GenerateNewotp();
//   const { data, error } = await resend.emails.send({
//     from: 'onboarding@resend.dev',
//     to: "abhinav9241@gmail.com",
//     subject: `Thankyou for signing up! This is your OTP + ${otp}, `,
//     html: '<strong>It works!</strong>',
//   });

//   if (error) {
//     return console.error({ error });
//   }

//   console.log('Email sent successfully!', data);
// }