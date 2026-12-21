import {createElement} from "react";
import {LinearEcommerceCartArrowDown} from "../icons/LinearEcommerceCartArrowDown.js";
const styles={linear:LinearEcommerceCartArrowDown};
function CartArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartArrowDown};
