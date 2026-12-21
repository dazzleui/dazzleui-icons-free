import {createElement} from "react";
import {LinearHolidaysMenorah} from "../icons/LinearHolidaysMenorah.js";
const styles={linear:LinearHolidaysMenorah};
function Menorah({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Menorah};
