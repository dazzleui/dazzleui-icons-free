import {createElement} from "react";
import {LinearTimeClockFourThirty} from "../icons/LinearTimeClockFourThirty.js";
const styles={linear:LinearTimeClockFourThirty};
function ClockFourThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockFourThirty};
