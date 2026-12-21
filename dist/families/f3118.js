import {createElement} from "react";
import {LinearRestaurantMartiniGlass} from "../icons/LinearRestaurantMartiniGlass.js";
const styles={linear:LinearRestaurantMartiniGlass};
function MartiniGlass({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MartiniGlass};
