// import React, { useState } from "react";

import { useState } from "react"

// function NavBar({ cartNum, name }) {
//   const tabs = ["Home", "About", "Contact"];

//   return (
//     <nav className="bg-cyan-700 flex">
//       <span className="basis-1/3">Logo</span>
//       <ul className="flex basis-1/3">
//         {/* <li className="basis-1/3">Home</li>
//           <li className="basis-1/3">About</li>
//           <li className="basis-1/3">Contact</li> */}
//         {/* {tabs.foreach((tab) => (
//             <li>{tab}</li>
//           ))} */}
//         {tabs.map((tab, index) => (
//           <li key={index} className="basis-1/3 text-white">
//             {tab}
//           </li>
//         ))}
//       </ul>
//       <span className="badge bg-amber-400 rounded-sm p-2">{cartNum}</span>
//       <span>Hello, {name}</span>
//     </nav>
//   );
// }


function NavBar({counter , name}){
    // const [num,stateNum]=useState(0)
    return<>
    <nav className="bg-blue-300 flex items-center gap-3 px-4 py-2">
<svg alignmentBaseline="center" xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-cart-check-fill"  viewBox="0 0 16 16">
  <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1.646-7.646-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L8 8.293l2.646-2.647a.5.5 0 0 1 .708.708"/>
</svg>
    {counter}

   <span className="mr-2.5">Hello, {name}</span> 
    </nav>
    </>
    }
    export default NavBar;
