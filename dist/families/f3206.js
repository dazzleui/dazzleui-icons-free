import {createElement} from "react";
import {LinearShapesSquareRing} from "../icons/LinearShapesSquareRing.js";
const styles={linear:LinearShapesSquareRing};
function SquareRing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareRing};
