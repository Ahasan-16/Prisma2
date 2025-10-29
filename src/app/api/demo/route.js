
import {NextResponse} from "next/server";
import {PrismaClient} from "/src/generated/prisma/client";

export async function POST(req, res) {
    try{
        const prisma =new PrismaClient();

        const agg1 =await prisma.employee.aggregate({
            _count:{Salary:true},//salary te kotogolo row ache
            _max:{Salary:true},//salary te all row er summation
            _min:{Salary:true},//salary te minimum value
            _avg:{Salary:true},//salary te average value
        });
        const agg2=await prisma.employee.groupBy({
            by:['firstName'],//firstName column dore er ekoi data golo group hobe
            having:{firstName:"Karim"},//group hobe shodo ei keyword er ,na hole having dea lagbe na
            _count:{id:true},// oi group e koita data ache
            _sum:{Salary:true},// oi group er total salary summation
        })
        return NextResponse.json({agg1: agg1, agg2: agg2});


    }
    catch (e) {
       return  NextResponse.json({message:e});
    }
}