import UserClass from "./UserClass";
import User from "./User";

const About = ()=>{
    return (
        <div>
            <h1>About</h1>
            <h2>This is Namaste react Web Series</h2>
            <User name={"jagadeesh (func)"} location ={"hyderabad"} />
            <UserClass name={"jagadeesh (class)"} location ={"assam"}/>
        </div>
    )
}

export default About ;