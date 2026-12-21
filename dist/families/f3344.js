import {createElement} from "react";
import {LinearTimeClockEight} from "../icons/LinearTimeClockEight.js";
const styles={linear:LinearTimeClockEight};
function ClockEight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockEight};
