import {createElement} from "react";
import {LinearShapesCircleThreeQuarters} from "../icons/LinearShapesCircleThreeQuarters.js";
const styles={linear:LinearShapesCircleThreeQuarters};
function CircleThreeQuarters({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleThreeQuarters};
