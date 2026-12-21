import {createElement} from "react";
import {LinearTimeClockMinus} from "../icons/LinearTimeClockMinus.js";
const styles={linear:LinearTimeClockMinus};
function ClockMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockMinus};
