import {createElement} from "react";
import {LinearAlertSensorTriangleExclamation} from "../icons/LinearAlertSensorTriangleExclamation.js";
const styles={linear:LinearAlertSensorTriangleExclamation};
function SensorTriangleExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SensorTriangleExclamation};
