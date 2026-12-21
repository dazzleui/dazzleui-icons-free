import {createElement} from "react";
import {LinearCalendarCalendarXmark} from "../icons/LinearCalendarCalendarXmark.js";
const styles={linear:LinearCalendarCalendarXmark};
function CalendarXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarXmark};
