import {createElement} from "react";
import {LinearDevicesDisc} from "../icons/LinearDevicesDisc.js";
const styles={linear:LinearDevicesDisc};
function Disc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Disc};
