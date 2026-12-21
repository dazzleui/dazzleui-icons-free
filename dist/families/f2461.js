import {createElement} from "react";
import {LinearEditingEyeDropperHalf} from "../icons/LinearEditingEyeDropperHalf.js";
const styles={linear:LinearEditingEyeDropperHalf};
function EyeDropperHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EyeDropperHalf};
