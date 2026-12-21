import {createElement} from "react";
import {LinearTimeClockEleven} from "../icons/LinearTimeClockEleven.js";
const styles={linear:LinearTimeClockEleven};
function ClockEleven({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockEleven};
