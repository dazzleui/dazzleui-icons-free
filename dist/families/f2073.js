import {createElement} from "react";
import {LinearCalendarCalendarLinesAlt} from "../icons/LinearCalendarCalendarLinesAlt.js";
const styles={linear:LinearCalendarCalendarLinesAlt};
function CalendarLinesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarLinesAlt};
