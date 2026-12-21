import {createElement} from "react";
import {LinearEditingCircleMinus} from "../icons/LinearEditingCircleMinus.js";
const styles={linear:LinearEditingCircleMinus};
function CircleMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleMinus};
