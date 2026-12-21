import {createElement} from "react";
import {LinearBusinessTrademark} from "../icons/LinearBusinessTrademark.js";
const styles={linear:LinearBusinessTrademark};
function Trademark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Trademark};
