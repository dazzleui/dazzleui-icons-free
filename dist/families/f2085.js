import {createElement} from "react";
import {LinearCalendarCalendars} from "../icons/LinearCalendarCalendars.js";
const styles={linear:LinearCalendarCalendars};
function Calendars({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Calendars};
