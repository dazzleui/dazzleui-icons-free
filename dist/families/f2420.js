import {createElement} from "react";
import {LinearEcommerceCartShoppingFast} from "../icons/LinearEcommerceCartShoppingFast.js";
const styles={linear:LinearEcommerceCartShoppingFast};
function CartShoppingFast({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartShoppingFast};
