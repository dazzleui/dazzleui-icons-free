import {createElement} from "react";
import {LinearShapesStarHalfStroke} from "../icons/LinearShapesStarHalfStroke.js";
const styles={linear:LinearShapesStarHalfStroke};
function StarHalfStroke({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarHalfStroke};
