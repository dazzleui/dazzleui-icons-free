import {createElement} from "react";
import {LinearCalendarCalendarXmarkAlt} from "../icons/LinearCalendarCalendarXmarkAlt.js";
const styles={linear:LinearCalendarCalendarXmarkAlt};
function CalendarXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarXmarkAlt};
