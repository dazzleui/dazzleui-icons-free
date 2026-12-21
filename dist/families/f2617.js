import {createElement} from "react";
import {LinearEnergySignalFair} from "../icons/LinearEnergySignalFair.js";
const styles={linear:LinearEnergySignalFair};
function SignalFair({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SignalFair};
