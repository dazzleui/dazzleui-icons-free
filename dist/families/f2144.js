import {createElement} from "react";
import {LinearCodingRectangleXmark} from "../icons/LinearCodingRectangleXmark.js";
const styles={linear:LinearCodingRectangleXmark};
function RectangleXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RectangleXmark};
