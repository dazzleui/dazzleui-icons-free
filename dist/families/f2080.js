import {createElement} from "react";
import {LinearCalendarCalendarUser} from "../icons/LinearCalendarCalendarUser.js";
const styles={linear:LinearCalendarCalendarUser};
function CalendarUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarUser};
