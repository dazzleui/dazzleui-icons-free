import {createElement} from "react";
import {LinearTimeClockThree} from "../icons/LinearTimeClockThree.js";
const styles={linear:LinearTimeClockThree};
function ClockThree({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockThree};
