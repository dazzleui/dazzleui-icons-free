import {createElement} from "react";
import {LinearArrowsArrowCircleDown} from "../icons/LinearArrowsArrowCircleDown.js";
const styles={linear:LinearArrowsArrowCircleDown};
function ArrowCircleDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowCircleDown};
