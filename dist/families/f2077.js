import {createElement} from "react";
import {LinearCalendarCalendarPen} from "../icons/LinearCalendarCalendarPen.js";
const styles={linear:LinearCalendarCalendarPen};
function CalendarPen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarPen};
