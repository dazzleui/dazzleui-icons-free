import {createElement} from "react";
import {LinearTimeHourglassHalf} from "../icons/LinearTimeHourglassHalf.js";
const styles={linear:LinearTimeHourglassHalf};
function HourglassHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HourglassHalf};
