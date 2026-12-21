import {createElement} from "react";
import {LinearTimeClockSixThirty} from "../icons/LinearTimeClockSixThirty.js";
const styles={linear:LinearTimeClockSixThirty};
function ClockSixThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockSixThirty};
