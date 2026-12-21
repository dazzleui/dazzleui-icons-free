import {createElement} from "react";
import {LinearHalloweenHalloweenCalendarBat} from "../icons/LinearHalloweenHalloweenCalendarBat.js";
const styles={linear:LinearHalloweenHalloweenCalendarBat};
function HalloweenCalendarBat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HalloweenCalendarBat};
