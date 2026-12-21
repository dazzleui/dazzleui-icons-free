import {createElement} from "react";
import {LinearEnergySignalGood} from "../icons/LinearEnergySignalGood.js";
const styles={linear:LinearEnergySignalGood};
function SignalGood({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SignalGood};
