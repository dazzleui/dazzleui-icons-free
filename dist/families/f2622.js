import {createElement} from "react";
import {LinearEnergySignalStrong} from "../icons/LinearEnergySignalStrong.js";
const styles={linear:LinearEnergySignalStrong};
function SignalStrong({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SignalStrong};
