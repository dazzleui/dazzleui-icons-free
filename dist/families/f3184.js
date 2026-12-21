import {createElement} from "react";
import {LinearShapesDiceFive} from "../icons/LinearShapesDiceFive.js";
const styles={linear:LinearShapesDiceFive};
function DiceFive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiceFive};
