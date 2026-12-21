import {createElement} from "react";
import {LinearMapsFlag} from "../icons/LinearMapsFlag.js";
const styles={linear:LinearMapsFlag};
function Flag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Flag};
