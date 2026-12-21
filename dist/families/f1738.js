import {createElement} from "react";
import {LinearAlertSensor} from "../icons/LinearAlertSensor.js";
const styles={linear:LinearAlertSensor};
function Sensor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sensor};
