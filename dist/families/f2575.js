import {createElement} from "react";
import {LinearEnergyBluetoothOn} from "../icons/LinearEnergyBluetoothOn.js";
const styles={linear:LinearEnergyBluetoothOn};
function BluetoothOn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BluetoothOn};
