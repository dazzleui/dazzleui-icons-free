import {createElement} from "react";
import {LinearEcommerceCartMinus} from "../icons/LinearEcommerceCartMinus.js";
const styles={linear:LinearEcommerceCartMinus};
function CartMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartMinus};
