import {createElement} from "react";
import {LinearTimeClockDesk} from "../icons/LinearTimeClockDesk.js";
const styles={linear:LinearTimeClockDesk};
function ClockDesk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockDesk};
