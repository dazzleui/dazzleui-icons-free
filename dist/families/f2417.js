import {createElement} from "react";
import {LinearEcommerceCartCheck} from "../icons/LinearEcommerceCartCheck.js";
const styles={linear:LinearEcommerceCartCheck};
function CartCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartCheck};
