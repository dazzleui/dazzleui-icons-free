import {createElement} from "react";
import {LinearDevicesCarBattery} from "../icons/LinearDevicesCarBattery.js";
const styles={linear:LinearDevicesCarBattery};
function CarBattery({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CarBattery};
