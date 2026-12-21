import {createElement} from "react";
import {LinearHolidaysSantaClaus} from "../icons/LinearHolidaysSantaClaus.js";
const styles={linear:LinearHolidaysSantaClaus};
function SantaClaus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SantaClaus};
