import {createElement} from "react";
import {LinearCalendarCalendarCirclePlus} from "../icons/LinearCalendarCalendarCirclePlus.js";
const styles={linear:LinearCalendarCalendarCirclePlus};
function CalendarCirclePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarCirclePlus};
