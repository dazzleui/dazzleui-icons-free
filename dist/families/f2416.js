import {createElement} from "react";
import {LinearEcommerceCartArrowUp} from "../icons/LinearEcommerceCartArrowUp.js";
const styles={linear:LinearEcommerceCartArrowUp};
function CartArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartArrowUp};
