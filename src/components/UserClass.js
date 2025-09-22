import React from "react";

class UserClass extends React.Component{
    constructor(props){
        super(props);
        // console.log(props);
        this.state={
            count:1,
            add:1,
        }
    }
    render(){
        const {name,location}=this.props;
        const {count,add}=this.state;
        return(
            <div className="user-card">
                <h2>count : {count}</h2>
                <button onClick={()=>{
                    this.setState({
                        count:this.state.count+1,
                        add:add+1,
                    })
                }}>Count Increment</button>
                <h2>Name: {name}</h2>
                <h3>location: {location}</h3>
                <h3>contact: jag@123</h3>
            </div>
        )
    }
}

export default UserClass;