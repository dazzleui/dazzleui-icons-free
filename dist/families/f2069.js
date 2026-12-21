import {createElement} from "react";
import {LinearCalendarCalendarDays} from "../icons/LinearCalendarCalendarDays.js";
const styles={linear:LinearCalendarCalendarDays};
function CalendarDays({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarDays};
