import {createElement} from "react";
import {LinearTimeClockExclamation} from "../icons/LinearTimeClockExclamation.js";
const styles={linear:LinearTimeClockExclamation};
function ClockExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockExclamation};
