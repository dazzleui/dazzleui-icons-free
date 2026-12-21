import {createElement} from "react";
import {LinearArrowsRepeat} from "../icons/LinearArrowsRepeat.js";
const styles={linear:LinearArrowsRepeat};
function Repeat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Repeat};
