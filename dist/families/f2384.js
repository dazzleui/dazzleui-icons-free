import {createElement} from "react";
import {LinearDevicesProjector} from "../icons/LinearDevicesProjector.js";
const styles={linear:LinearDevicesProjector};
function Projector({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Projector};
