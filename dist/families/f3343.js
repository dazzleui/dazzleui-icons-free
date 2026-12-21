import {createElement} from "react";
import {LinearTimeClockEightThirty} from "../icons/LinearTimeClockEightThirty.js";
const styles={linear:LinearTimeClockEightThirty};
function ClockEightThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockEightThirty};
