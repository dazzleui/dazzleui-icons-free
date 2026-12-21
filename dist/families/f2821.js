import {createElement} from "react";
import {LinearHalloweenHalloweenCalendarAlt} from "../icons/LinearHalloweenHalloweenCalendarAlt.js";
const styles={linear:LinearHalloweenHalloweenCalendarAlt};
function HalloweenCalendarAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HalloweenCalendarAlt};
