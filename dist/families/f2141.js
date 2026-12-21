import {createElement} from "react";
import {LinearCodingNotdef} from "../icons/LinearCodingNotdef.js";
const styles={linear:LinearCodingNotdef};
function Notdef({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Notdef};
