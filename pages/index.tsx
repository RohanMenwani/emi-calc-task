
"use static"
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
interface emiFields {
    principle: number
    interest: number
    duration: number
}


export default function Home() {
const { register, handleSubmit } = useForm<emiFields>()
    const [answer, setAnswer] = useState<any>({})
    const onSubmit: SubmitHandler<emiFields> = (data) => {
        let numDuration = +data.duration
        let numDurationMonthly = +data.duration * 12;
        let numprincipal = +data.principle;
        let numInterest = +data.interest;
        let curratedInterest = +data.interest / 12 / 100;


        const calc = (1 + curratedInterest) ^ numDurationMonthly;
        const calc2 = ((1 + curratedInterest) ^ numDurationMonthly) - 1;

        const emi = roundOff((numprincipal * curratedInterest) * (calc / calc2));


        const interest = roundOff((numprincipal * numDuration * numInterest) / 100);

        const total = interest + numprincipal;

        setAnswer({ total, interest, emi });

    }

    const roundOff = (num: number) => Math.round(num * 100) / 100

    return <div className="flex justify-center">
        <div className="bg-white text-black gap-2 flex flex-col p-4">
            <h2>Emi Calculator - Rohan</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="flex- flex-col">

                <div className="gap-3 flex">

                    <label>Principal</label>
                    {/* <input type="text" name="principle" /> */}
                    <input {...register("principle")} />
                </div>

                <div className="gap-3 flex">

                    <label>Rate of interest</label>
                    {/* <input type="text" name="interest" /> */}
                    <input {...register("interest")} />
                </div>

                <div className="gap-3 flex">

                    <label>No. of years(tenure)</label>
                    {/* <input type="text" name="duration" /> */}
                    <input {...register("duration")} />
                </div>

                <input type="submit" className="bg-blue" />

            </form>
        {answer.total &&

            <div>
                <p>Total payable amount: {answer.total}</p>
                <p>Total Interest amount: {answer.interest}</p>
                <p>Monthly EMi: {answer.emi}</p>

            </div>
        }
        </div>
    </div>
}
