import React from "react";
import { useState } from "react";


export default function useSize(put)
{
    const [i,seti]=useState(put)

    const addput=(i)=>{seti(i=>i+1)}
    const delput=(i)=>{seti(i=>i>0 ? i-1 : i)}

    return {i,addput,delput}
}