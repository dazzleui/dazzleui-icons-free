import {createElement} from "react";
import {LinearShapesRhombus} from "../icons/LinearShapesRhombus.js";
const styles={linear:LinearShapesRhombus};
function Rhombus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Rhombus};
