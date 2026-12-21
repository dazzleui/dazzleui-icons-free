import {createElement} from "react";
import {LinearTimeAlarmSnooze} from "../icons/LinearTimeAlarmSnooze.js";
const styles={linear:LinearTimeAlarmSnooze};
function AlarmSnooze({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlarmSnooze};
