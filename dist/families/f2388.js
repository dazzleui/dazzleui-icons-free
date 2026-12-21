import {createElement} from "react";
import {LinearDevicesSimcard} from "../icons/LinearDevicesSimcard.js";
const styles={linear:LinearDevicesSimcard};
function Simcard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Simcard};
