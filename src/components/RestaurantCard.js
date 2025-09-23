import { SWIGGY_IMG_CDN } from "../utils/constants"; // adjust path if needed


const RestaurantCard = (props)=>{ 
    
    const {resData} = props;
    
    // ✅ now destructuring from resData.info
    const {name,cuisines,avgRating,sla,cloudinaryImageId,costForTwo}=resData?.info;

    return (
        <div className="res-card" style={{backgroundColor : "#f0f0f0"}}>
            <img 
                className="res-logo" 
                src={`${SWIGGY_IMG_CDN}${cloudinaryImageId}`} // ✅ use constant here 
                alt="res-logo"></img>
            
            <h3>{name}</h3>
            <h4> {cuisines.join(", ")} </h4>
            <h4>{costForTwo}</h4>
            <h4>{avgRating} stars</h4>
            <h4>{sla?.deliveryTime} minutes</h4>
        </div>
    );
};


// higher order component 

// input - restuarnt card ==> resturantcardPromoted

export const withPromotedLabel = (RestaurantCard)=>{
    return (props)=>{
        return (
            <div>
                <label className="veg">VEG </label>
                <RestaurantCard {...props}/>
            </div>
        );
    }
}
export default RestaurantCard;
