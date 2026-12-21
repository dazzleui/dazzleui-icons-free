import {createElement} from "react";
import {LinearEnergySignalStreamSlash} from "../icons/LinearEnergySignalStreamSlash.js";
const styles={linear:LinearEnergySignalStreamSlash};
function SignalStreamSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SignalStreamSlash};
