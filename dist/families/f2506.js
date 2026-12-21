import {createElement} from "react";
import {LinearEditingPen} from "../icons/LinearEditingPen.js";
const styles={linear:LinearEditingPen};
function Pen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Pen};
