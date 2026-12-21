import {createElement} from "react";
import {LinearTimeClockTwelve} from "../icons/LinearTimeClockTwelve.js";
const styles={linear:LinearTimeClockTwelve};
function ClockTwelve({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockTwelve};
