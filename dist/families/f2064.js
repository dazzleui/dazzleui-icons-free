import {createElement} from "react";
import {LinearCalendarCalendarCheck} from "../icons/LinearCalendarCalendarCheck.js";
const styles={linear:LinearCalendarCalendarCheck};
function CalendarCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarCheck};
