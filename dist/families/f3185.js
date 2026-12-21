import {createElement} from "react";
import {LinearShapesDiceFour} from "../icons/LinearShapesDiceFour.js";
const styles={linear:LinearShapesDiceFour};
function DiceFour({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiceFour};
