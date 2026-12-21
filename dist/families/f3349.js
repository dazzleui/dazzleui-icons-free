import {createElement} from "react";
import {LinearTimeClockFive} from "../icons/LinearTimeClockFive.js";
const styles={linear:LinearTimeClockFive};
function ClockFive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockFive};
