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
const h = React.createElement("parent",{id:"parent"}, React.createElement("child",{id:"child"},[React.createElement("h1",{id:"heading1"},"iam h1 tag"),React.createElement("h2",{id:"heading2"},"iam h2 tag")]));


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(h);