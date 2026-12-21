import {createElement} from "react";
import {LinearShapesRectangleVertical} from "../icons/LinearShapesRectangleVertical.js";
const styles={linear:LinearShapesRectangleVertical};
function RectangleVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RectangleVertical};
