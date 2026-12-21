import {createElement} from "react";
import {LinearCalendarCalendarLinesPen} from "../icons/LinearCalendarCalendarLinesPen.js";
const styles={linear:LinearCalendarCalendarLinesPen};
function CalendarLinesPen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarLinesPen};
