import {createElement} from "react";
import {LinearTimeClockTen} from "../icons/LinearTimeClockTen.js";
const styles={linear:LinearTimeClockTen};
function ClockTen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockTen};
