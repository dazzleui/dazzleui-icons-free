import {createElement} from "react";
import {LinearTimeStopwatch} from "../icons/LinearTimeStopwatch.js";
const styles={linear:LinearTimeStopwatch};
function Stopwatch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Stopwatch};
