import {createElement} from "react";
import {LinearArrowsArrowLeft} from "../icons/LinearArrowsArrowLeft.js";
const styles={linear:LinearArrowsArrowLeft};
function ArrowLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowLeft};
