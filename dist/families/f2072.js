import {createElement} from "react";
import {LinearCalendarCalendarHeart} from "../icons/LinearCalendarCalendarHeart.js";
const styles={linear:LinearCalendarCalendarHeart};
function CalendarHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CalendarHeart};
