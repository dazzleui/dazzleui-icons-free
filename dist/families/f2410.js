import {createElement} from "react";
import {LinearEcommerceBagsShopping} from "../icons/LinearEcommerceBagsShopping.js";
const styles={linear:LinearEcommerceBagsShopping};
function BagsShopping({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BagsShopping};
