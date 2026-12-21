import {createElement} from "react";
import {LinearCalendarCalendar} from "../icons/LinearCalendarCalendar.js";
const styles={linear:LinearCalendarCalendar};
function Calendar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Calendar};
