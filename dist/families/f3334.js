import {createElement} from "react";
import {LinearTimeAlarmExclamation} from "../icons/LinearTimeAlarmExclamation.js";
const styles={linear:LinearTimeAlarmExclamation};
function AlarmExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlarmExclamation};
