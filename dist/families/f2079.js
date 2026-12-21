import {createElement} from "react";
import {LinearCalendarCalendarPlus} from "../icons/LinearCalendarCalendarPlus.js";
const styles={linear:LinearCalendarCalendarPlus};
function CalendarPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarPlus};
