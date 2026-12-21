import {createElement} from "react";
import {LinearAlertSensorOn} from "../icons/LinearAlertSensorOn.js";
const styles={linear:LinearAlertSensorOn};
function SensorOn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SensorOn};
