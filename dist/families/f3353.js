import {createElement} from "react";
import {LinearTimeClockNineThirty} from "../icons/LinearTimeClockNineThirty.js";
const styles={linear:LinearTimeClockNineThirty};
function ClockNineThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockNineThirty};
