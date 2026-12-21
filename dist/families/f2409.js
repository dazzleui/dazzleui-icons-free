import {createElement} from "react";
import {LinearEcommerceBagShopping} from "../icons/LinearEcommerceBagShopping.js";
const styles={linear:LinearEcommerceBagShopping};
function BagShopping({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BagShopping};
