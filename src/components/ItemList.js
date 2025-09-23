const ItemList = ({items})=>{
    return(
        <div>
            <ul>
                {items.map( item => <div key={item.card.info.id}> <div><span>{item.card.info.name}</span> <span>{item?.card?.info?.price/100 ||  item?.card?.info?.defaultPrice/100}</span></div><p>{item.card.info.description}</p></div>)}
            </ul>
        </div>
    )
}

export default  ItemList;