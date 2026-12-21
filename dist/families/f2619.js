import {createElement} from "react";
import {LinearEnergySignalSlash} from "../icons/LinearEnergySignalSlash.js";
const styles={linear:LinearEnergySignalSlash};
function SignalSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SignalSlash};
