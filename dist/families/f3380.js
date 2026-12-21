import {createElement} from "react";
import {LinearTimeStopwatch10} from "../icons/LinearTimeStopwatch10.js";
const styles={linear:LinearTimeStopwatch10};
function Stopwatch10({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Stopwatch10};
