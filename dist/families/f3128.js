import {createElement} from "react";
import {LinearSecurityDoorClosed} from "../icons/LinearSecurityDoorClosed.js";
const styles={linear:LinearSecurityDoorClosed};
function DoorClosed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DoorClosed};
