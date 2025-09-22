import { useState } from "react";

const User = ({name,location}) => {
    const [count, setCount]=useState(100);
    const [add]=useState(1000);
    return (
        <div className="user-card">
            <h2>count : {count}</h2>
                <button onClick={()=>{
                    setCount(count+1);
                }}>Count Increment</button>
            <h2>Name: {name}</h2>
            <h3>location: {location} </h3>
            <h3>contact: jag@123</h3>
        </div>
    )
}

export default User;