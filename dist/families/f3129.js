import {createElement} from "react";
import {LinearSecurityDoorOpen} from "../icons/LinearSecurityDoorOpen.js";
const styles={linear:LinearSecurityDoorOpen};
function DoorOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DoorOpen};
