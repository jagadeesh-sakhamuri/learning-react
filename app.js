// const h = React.createElement("h1", { id:"heading"}, "hello from React JS");

{/* <div id="parent">
    <duv id="child">
        <h1>iam h1</h1>
    </duv>
</div> */}
// const h = React.createElement("parent",{id:"parent"}, React.createElement("child",{id:"child"},React.createElement("h1",{},"iam h1 tag")));
{/* <div id="parent">
    <duv id="child">
        <h1>iam h1</h1>
        <h2>iam h2 </h2>
    </duv>
</div> */}

import React from "react";
import ReactDOM from "react-dom/client";

// const h = React.createElement("parent",{id:"parent"}, React.createElement("child",{id:"child"},[React.createElement("h1",{id:"heading1"},"iam h1 tag"),React.createElement("h2",{id:"heading2"},"iam h2 tag")]));



//jsx
//const jsxHeading=<h1 id="jsxHead">react using jsx </h1>
//const root = ReactDOM.createRoot(document.getElementById("root"));

// REACT Element 
const title = <h1>Title of the page is displayed here</h1>


//REACT function component
const a=1000 , b=300;
const Nav = ()=>(
    <div id="page">
        <h2>Nav Bar - of the page</h2>
        {title}
        <h3>body of the page</h3>
        <h1> value is {a+b}</h1>
    </div>
);
const Heading = () => (
    <>
    <Nav/>
   <h1>React Usage From Function Component</h1>
   
   </>
);
const Footer = ()=>(
    <div>{Heading()}</div>
    
    // <h1>copyrights reserved</h1>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Footer/>);