import {createElement} from "react";
import {LinearEditingGripDots} from "../icons/LinearEditingGripDots.js";
const styles={linear:LinearEditingGripDots};
function GripDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GripDots};
