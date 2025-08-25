import React from "react";
import Ju from "../assets/joinUs.png"

export default function JoinUs()
{
        return(
           
            <div className="flex items-center justify-center ">
              <div className="h-96 w-full bg-[#0f77e9] pr-2"></div>
              <img src={Ju} className="h-96 w-auto border-transparent" alt="Join Us" />
              <div className="h-96 w-full bg-[#0f77e9] pl-2"></div>
             </div>
    
        );
}