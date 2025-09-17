import { SWIGGY_IMG_CDN } from "../utils/constants"; // adjust path if needed


const styleCard = {
    backgroundColor : "#f0f0f0" //this is an js object - we will pass this js object in INLINE STYLE

    // style={styleCard}
    // or
    // style={{backgroundColor : "#f0f0f0" }}
}


// const RestaurantCard = (props)=>{ ----- direct use of props 
const RestaurantCard = (props)=>{ 
    
    const {resData} = props;
    
    // ✅ now destructuring from resData.info
    const {name,cuisines,avgRating,sla,cloudinaryImageId,costForTwo}=resData?.info;

    return (
        <div className="res-card" style={styleCard}>
            <img 
                className="res-logo" 
                src={`${SWIGGY_IMG_CDN}${cloudinaryImageId}`} // ✅ use constant here 
                alt="res-logo"></img>
            
            {/* STATIC */}

            {/* <h3>Meghana Foods</h3>
            <h4>Biryani , North Indian , Asian </h4>
            <h4>4.4 Stars</h4>
            <h4>38 minutes</h4> */}

            {/* dynamic */}

            {/* <h3>{props.resName}</h3>
            <h4> {props.cuisine} </h4>
            <h4>{props.rating}</h4>
            <h4> {props.delivery}</h4> */}

            {/* DESTRUCTURING  */}
            
            <h3>{name}</h3>
            <h4> {cuisines.join(", ")} </h4>
            <h4>{costForTwo}</h4>
            <h4>{avgRating} stars</h4>
            <h4>{sla?.deliveryTime} minutes</h4>
        </div>
    );
};

export default RestaurantCard;
