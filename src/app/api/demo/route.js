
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
        });
        const agg3=await prisma.employee.findMany({
            // where:{Salary:{equals:35000}},//equal,in,notIn,lt,lte,gt,gte,startsWith,endsWith,contains
            // select:{firstName:true},//oporer line r ei line mane jader salary 35000 ,sodo tader firstName dekabe
            // where:{Salary:{in:[35000,50000]}}//ei ta mane array vitore dea man gola jodi table e take
            // where:{Salary:{gte:10000,lte:50000}},//ei duita ranger er vitorer data golo
        })
        const agg4=await prisma.employee.findMany({
            where:{
                AND:[//ei array er bitor multiple conditions dea jabe,(AND,OR,NOT)apply hobe condition er opor
                    {firstName:{contains:"Karim"}},
                    {Salary:{gt:20000}}
                ]
            }
        })

        return NextResponse.json({agg1: agg1, agg2: agg2,agg3: agg3,agg4:agg4});


    }
    catch (e) {
       return  NextResponse.json({message:e});
    }
}