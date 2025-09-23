import { useState } from "react";
import ItemList from "./ItemList";

const RestaurantCategory = ({data , showItems , setShowIndex})=>{

    const handleClick = ()=>{
        setShowIndex();
        // setShowItems(!showItems);
    }
    return (
        <div >
            <div className="category-header">
                <div className="category-title" onClick={handleClick}><span>{data.title} ({data.itemCards.length})</span></div>
                {showItems && <ItemList items={data.itemCards}/> }
            </div>
            
        </div>
        
    );
}

export default RestaurantCategory;