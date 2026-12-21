import {createElement} from "react";
import {LinearRestaurantRestaurantMenu} from "../icons/LinearRestaurantRestaurantMenu.js";
const styles={linear:LinearRestaurantRestaurantMenu};
function RestaurantMenu({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RestaurantMenu};
