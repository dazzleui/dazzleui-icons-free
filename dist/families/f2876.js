import {createElement} from "react";
import {LinearHolidaysSleigh} from "../icons/LinearHolidaysSleigh.js";
const styles={linear:LinearHolidaysSleigh};
function Sleigh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sleigh};
