import {createElement} from "react";
import {LinearEnergyBluetoothSlash} from "../icons/LinearEnergyBluetoothSlash.js";
const styles={linear:LinearEnergyBluetoothSlash};
function BluetoothSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BluetoothSlash};
