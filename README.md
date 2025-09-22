# learning-react


# food ordering app
// Header
//     -logo
//     -nav-items
// Body
//     -search
//     -restaurant-container
//         -Rescard
//             -img
//             -nameofres , star  rating , cuisine , delivery time
// footer
//     -copyright
//     -links
//     -Address
//     -contact

EPISODE 5:

there are two types of EXPORTS AND IMPORTS 

. export default <name of varibale>
. import component from "path";

- exxport const Component;
import {Component} from "path";

can we use named export and default export at a time ?

PART 02 : we will make our website dynamic REACK HOOKS

lets develop a filter button - which gives us top rated restuarants ( rating > 4) 

REACT HOOK - it is a normal js function/ UTILITY function which is given to us by react ( SOME LOGIC IS WRITTEN in that function  )

THERE ARE TWO IMPORTNAT HOOKS 
- useState() - it is use to generate Super Powerful react variables
- useEffect()

to modify the state variable . we use SetListOfVariable to update (it is passed as 2 arg in state variable )

WHEN EVER A STATE VARIABLE UPDATES REACT WILL RE RENDERS THE COMPONENT





HOW TO GET SWIGGY API ( episode 6.1 )

- open swiggy -> inspet element -> netwok page -> refresh the page -> select FETCH/XHR -> api call -> Haeder -> copy REQUESTED URL ( or left click - copy url ) -> paste in code 
- open the link in new tab ( api link ) -> install extension JSON viewer 
- DESTURCTURING : the api is returing data for lot of things , but we are intrested in restuarant list only  , we can see cards ( it is an object - contating multiplte objects  ) first object is giving data of best offers ,  second object is whats on your mind , third obejct ( third card ) it is giviing top restuarnts in bengalore , fourth object is giving title - online resturants in bengalore , fifth object is giving filters , sixth object is giving the restaurnats data ( we need this ) - this data is huge ( nested ) - we need only resturants from this . [ 6th object (index 5)-> restuarnts]
- EXTRACTING : json?.data?.cards[5]?.card?.card?.gridElements?.infoWithStyle?.restaurants ( it gives list of restuarants ) ||||| restuarant.info.id , restuarant.info.sla?.slaString
- for more resturants , load more resturants then we can see UPDATE API , we can access using fetch post call


HOW TO BYPASS CORS PLUGIN ( episode 6.2 )
- open CorsProxy.io ( it helps us to bypass cors )
- copy the url ( or - append https://corsproxy.io/swiggyapilink )
- give the above url before swiggy api 
- now we are directly not calling swiggy api . we are going corsproxy and it is internally handling swiggy api 
- it is limited ( 40 requets for an hour - enough for development )


EPISODE 7 : Diving Deeper into Hooks ,  Routing Apllication

