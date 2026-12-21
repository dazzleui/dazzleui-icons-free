import {createElement} from "react";
import {LinearTimeClockTenThirty} from "../icons/LinearTimeClockTenThirty.js";
const styles={linear:LinearTimeClockTenThirty};
function ClockTenThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockTenThirty};
