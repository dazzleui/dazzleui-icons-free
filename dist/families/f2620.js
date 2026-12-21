import {createElement} from "react";
import {LinearEnergySignalSteam} from "../icons/LinearEnergySignalSteam.js";
const styles={linear:LinearEnergySignalSteam};
function SignalSteam({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SignalSteam};
