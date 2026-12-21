import {createElement} from "react";
import {LinearHalloweenHalloweenCalendar} from "../icons/LinearHalloweenHalloweenCalendar.js";
const styles={linear:LinearHalloweenHalloweenCalendar};
function HalloweenCalendar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HalloweenCalendar};
