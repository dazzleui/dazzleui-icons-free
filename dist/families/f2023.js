import {createElement} from "react";
import {LinearBusinessMemoPencil} from "../icons/LinearBusinessMemoPencil.js";
const styles={linear:LinearBusinessMemoPencil};
function MemoPencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MemoPencil};
