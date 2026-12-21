import {createElement} from "react";
import {LinearCodingWindowFlip} from "../icons/LinearCodingWindowFlip.js";
const styles={linear:LinearCodingWindowFlip};
function WindowFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WindowFlip};
