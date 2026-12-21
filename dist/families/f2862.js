import {createElement} from "react";
import {LinearHolidaysLightsHoliday} from "../icons/LinearHolidaysLightsHoliday.js";
const styles={linear:LinearHolidaysLightsHoliday};
function LightsHoliday({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LightsHoliday};
