import {createElement} from "react";
import {LinearRestaurantForkSpoon} from "../icons/LinearRestaurantForkSpoon.js";
const styles={linear:LinearRestaurantForkSpoon};
function ForkSpoon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ForkSpoon};
