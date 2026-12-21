import {createElement} from "react";
import {LinearMedicalHealthMonitorHeartRate} from "../icons/LinearMedicalHealthMonitorHeartRate.js";
const styles={linear:LinearMedicalHealthMonitorHeartRate};
function MonitorHeartRate({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorHeartRate};
