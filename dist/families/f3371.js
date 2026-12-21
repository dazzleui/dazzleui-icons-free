import {createElement} from "react";
import {LinearTimeClockTwo} from "../icons/LinearTimeClockTwo.js";
const styles={linear:LinearTimeClockTwo};
function ClockTwo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockTwo};
