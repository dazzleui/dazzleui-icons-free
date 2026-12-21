import {createElement} from "react";
import {LinearEcommerceCartShopping} from "../icons/LinearEcommerceCartShopping.js";
const styles={linear:LinearEcommerceCartShopping};
function CartShopping({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartShopping};
