import {createElement} from "react";
import {LinearShapesSquareQuarters} from "../icons/LinearShapesSquareQuarters.js";
const styles={linear:LinearShapesSquareQuarters};
function SquareQuarters({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareQuarters};
