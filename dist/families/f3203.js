import {createElement} from "react";
import {LinearShapesShapes} from "../icons/LinearShapesShapes.js";
const styles={linear:LinearShapesShapes};
function Shapes({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Shapes};
