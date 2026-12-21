import {createElement} from "react";
import {LinearArrowsArrowDownLeft} from "../icons/LinearArrowsArrowDownLeft.js";
const styles={linear:LinearArrowsArrowDownLeft};
function ArrowDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDownLeft};
