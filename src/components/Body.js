import RestaurantCard , {withPromotedLabel} from "./RestaurantCard";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";

const Body = () => {

    // STATE variable - super powerful variable ( FOR THIS WE USE REACT HOOK )
    // it is used to create Local State Variable
    // const [listOfRestaurants, setListOfRestaurants] = useState([
    //     {
    //         info: {
    //             id: "426776",
    //             name: "Theobroma",
    //             cloudinaryImageId: "RX_THUMBNAIL/IMAGES/VENDOR/2025/8/14/c539965e-4096-491f-8e0d-d4d4a9c63d8d_426776.JPG",
    //             cuisines: ["Desserts", "Bakery", "Beverages"],
    //             costForTwo: "₹400 for two",
    //             avgRating: 4.6,
    //             sla: { deliveryTime: 30 }
    //         }
    //     },
    //     {
    //         info: {
    //             id: "393840",
    //             name: "Chinese Wok",
    //             cloudinaryImageId: "e0839ff574213e6f35b3899ebf1fc597",
    //             cuisines: ["Chinese", "Asian", "Tibetan"],
    //             costForTwo: "₹250 for two",
    //             avgRating: 4.2,
    //             sla: { deliveryTime: 25 }
    //         }
    //     },
    //     {
    //         info: {
    //             id: "307",
    //             name: "A2B - Adyar Ananda Bhavan",
    //             cloudinaryImageId: "gxydb9wvkadarapno4hk",
    //             cuisines: ["South Indian", "North Indian", "Sweets"],
    //             costForTwo: "₹300 for two",
    //             avgRating: 4.0,
    //             sla: { deliveryTime: 20 }
    //         }
    //     },
    //     {
    //         info: {
    //             id: "10576",
    //             name: "Pizza Hut",
    //             cloudinaryImageId: "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/1/bb48c990-87ae-4884-83d8-03d73f3cd2a7_10576.JPG",
    //             cuisines: ["Pizzas"],
    //             costForTwo: "₹350 for two",
    //             avgRating: 3.8,
    //             sla: { deliveryTime: 35 }
    //         }
    //     }
    // ]); // State Variable
     const [listOfRestaurants, setListOfRestaurants] = useState([]);
     const [filteredRestaurant,setFilteredRestaurant]=useState([]);
    //let listofRestaurants= []; // normal Variable


    const [searchText , setSearchText] = useState("");

    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

    //useEffect()
    useEffect(() => {
        fetchData();
    }, []);
    // console.log("body rendered");
    const fetchData = async () => {
        const data = await fetch(
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532"
        );
        const json = await data.json();
        console.log(json);
        // setListOfRestaurants(json.data.cards[2].data.data.cards);
        
        // ✅ Extract restaurants safely from Swiggy API
        const restaurantsCard = json?.data?.cards.find(
            (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
        );

        const restaurants =
            restaurantsCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

        console.log(restaurants);
         // ✅ API already has info object → directly set
        setListOfRestaurants(restaurants);
        setFilteredRestaurant(restaurants);
    };


    return listOfRestaurants.length===0 ? (<Shimmer/>) : (
        <div className="body">
            <div className="filter">
                <div className="search-div">
                    <input type="text" className="search-box" value={searchText} onChange={(e)=>{
                        setSearchText(e.target.value);
                    }}/>
                    <button className="search-btn" onClick={()=>{
                        //filter the resturant cards and update the UI
                        //search text (data/value of input box)
                        const filteredRestaurant = listOfRestaurants.filter((res)=> res.info.name.toLowerCase().includes(searchText.toLowerCase()));
                        setFilteredRestaurant(filteredRestaurant);
                        console.log(searchText); 
                    }}>Search</button>
                </div> 
                <button className="filter-btn" onClick={() => {
                    // Filter logic here

                    const filteredList = listOfRestaurants.filter((res) => res.info.avgRating > 4.5);
                    // console.log(listOfRestaurants);
                    setFilteredRestaurant(filteredList);

                }}> Top Rated Restaurants</button>
            </div>
            <div className="res-container">
                {filteredRestaurant.map((restaurant) => {
                    return <Link key={restaurant.info.id} to={"/restaurant/" + restaurant.info.id }> {restaurant.info.veg ? <RestaurantCardPromoted resData={restaurant}/> : <RestaurantCard  resData={restaurant} />}</Link>
                    // internally Link uses Anchor Tag . Link is given by react-router-dom
                })}

                {/* <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/> */}

                {/* {resList.map((restaurant)=> (
                    <RestaurantCard key={restuarant.data.id} resData={Restaurant}/>
                ))} */}
                {/* the above code is to create no of restaurantcards based on resturants data present  */}
            </div>
        </div>
    );
};

export default Body;
