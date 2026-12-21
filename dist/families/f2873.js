import {createElement} from "react";
import {LinearHolidaysSantaHat} from "../icons/LinearHolidaysSantaHat.js";
const styles={linear:LinearHolidaysSantaHat};
function SantaHat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SantaHat};
