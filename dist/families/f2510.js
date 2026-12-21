import {createElement} from "react";
import {LinearEditingPlus} from "../icons/LinearEditingPlus.js";
const styles={linear:LinearEditingPlus};
function Plus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Plus};
