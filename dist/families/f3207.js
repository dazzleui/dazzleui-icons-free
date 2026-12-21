import {createElement} from "react";
import {LinearShapesSquareSmall} from "../icons/LinearShapesSquareSmall.js";
const styles={linear:LinearShapesSquareSmall};
function SquareSmall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareSmall};
