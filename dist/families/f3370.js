import {createElement} from "react";
import {LinearTimeClockTwoThirty} from "../icons/LinearTimeClockTwoThirty.js";
const styles={linear:LinearTimeClockTwoThirty};
function ClockTwoThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockTwoThirty};
