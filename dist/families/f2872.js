import {createElement} from "react";
import {LinearHolidaysSantaHatAlt} from "../icons/LinearHolidaysSantaHatAlt.js";
const styles={linear:LinearHolidaysSantaHatAlt};
function SantaHatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SantaHatAlt};
