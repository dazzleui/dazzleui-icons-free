import {createElement} from "react";
import {LinearEditingCirclePlus} from "../icons/LinearEditingCirclePlus.js";
const styles={linear:LinearEditingCirclePlus};
function CirclePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CirclePlus};
