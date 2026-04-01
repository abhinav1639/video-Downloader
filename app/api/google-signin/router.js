import { prisma } from "@/configs/prisma.config";
import { NextResponse } from "next/server";

export async function POST(req,res){
    const data = await req.json();
    const {name,email,photoUrl}=data;

    if(!email)
        return NextResponse.json({message:"failed in  google signin"}, {status:401});

    const existingUser = await prisma.user.findUnique({
        where:{email:email}
        
    });
if(existingUser){
    return NextResponse.json({message:"user already exists"},{status:200});
}else{
    const newUser = await prisma.user.create({data:{
        name:name,
        email:email,
        photoUrl:photoUrl
    }})
    return NextResponse.json({message:"user created successfully", user:newUser},{status:201});
}


}