import {createElement} from "react";
import {LinearEditingEyeDropper} from "../icons/LinearEditingEyeDropper.js";
const styles={linear:LinearEditingEyeDropper};
function EyeDropper({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EyeDropper};
