import {createElement} from "react";
import {LinearEcommerceCartXmark} from "../icons/LinearEcommerceCartXmark.js";
const styles={linear:LinearEcommerceCartXmark};
function CartXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CartXmark};
