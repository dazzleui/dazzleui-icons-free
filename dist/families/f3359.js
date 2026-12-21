import {createElement} from "react";
import {LinearTimeClockSeven} from "../icons/LinearTimeClockSeven.js";
const styles={linear:LinearTimeClockSeven};
function ClockSeven({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockSeven};
