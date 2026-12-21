import {createElement} from "react";
import {LinearHolidaysStocking} from "../icons/LinearHolidaysStocking.js";
const styles={linear:LinearHolidaysStocking};
function Stocking({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Stocking};
