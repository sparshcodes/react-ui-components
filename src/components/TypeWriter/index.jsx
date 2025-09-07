import { useState, useEffect } from "react";

export default function Typewriter() {

    const text = "Hello, I am Sparsh👋, a software engineer at P360";
    const [displayedText, setDisplayedText] = useState("");
    const [index,setIndex] = useState(0);

    useEffect(()=>{
        if(index < text.length){
            const timeout = setTimeout(()=>{
                setDisplayedText((prev)=> prev + text.charAt(index));
                setIndex((prev)=>prev+1);
            },100)
            return ()=>clearTimeout(timeout);
        }
    },[index])

  return (
   <div className="flex items-center justify-center bg-black px-5">
        <h1 className="text-white text-2xl font-mono">{displayedText}</h1>
   </div>
  );
}
