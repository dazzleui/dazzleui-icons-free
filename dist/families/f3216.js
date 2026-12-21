import {createElement} from "react";
import {LinearShapesTriangle} from "../icons/LinearShapesTriangle.js";
const styles={linear:LinearShapesTriangle};
function Triangle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Triangle};
