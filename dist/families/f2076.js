import {createElement} from "react";
import {LinearCalendarCalendarMinus} from "../icons/LinearCalendarCalendarMinus.js";
const styles={linear:LinearCalendarCalendarMinus};
function CalendarMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarMinus};
