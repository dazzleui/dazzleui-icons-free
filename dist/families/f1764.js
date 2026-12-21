import {createElement} from "react";
import {LinearArrowsArrowDownWideShort} from "../icons/LinearArrowsArrowDownWideShort.js";
const styles={linear:LinearArrowsArrowDownWideShort};
function ArrowDownWideShort({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDownWideShort};
