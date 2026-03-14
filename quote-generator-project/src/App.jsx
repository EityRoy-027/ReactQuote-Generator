import { useState } from "react"


function App() {
  
const [strings,setStrings] = useState('');

const allStrings =['Believe in yourself', 'Consistency beats motivation', 'Disipline creatses freedom', 'Dream big start small' ,'Small progress is still progress']

function allQuotes() {
let index = Math.floor(Math.random()*5);
setStrings(allStrings[index]);
}
  return (
    <>
     
     <div className="h-screen flex justify-center items-center">

    
    <div className="w-[400px] h-[400px] rounded-xl bg-amber-50 flex flex-col justify-around items-center p-8">

  <div className="font-bold text-4xl ">Quote Generator</div>
  <div className="w-full h-[45px] bg-pink-200 rounded-xl text-red-500 font-bold text-xl flex justify-center items-center">
    {strings}
  </div>
  <div>
    <button onClick={allQuotes} className="w-[110px] h-[40px] rounded-md bg-red-500 text-white">Generator</button>
  </div>

    </div>

     </div>

       
        
    </>
  )
}

export default App
