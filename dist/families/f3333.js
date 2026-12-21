import {createElement} from "react";
import {LinearTimeAlarmClock} from "../icons/LinearTimeAlarmClock.js";
const styles={linear:LinearTimeAlarmClock};
function AlarmClock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlarmClock};
