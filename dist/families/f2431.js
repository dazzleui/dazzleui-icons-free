import {createElement} from "react";
import {LinearEcommerceStarExclamation} from "../icons/LinearEcommerceStarExclamation.js";
const styles={linear:LinearEcommerceStarExclamation};
function StarExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarExclamation};
