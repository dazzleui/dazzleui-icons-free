import {createElement} from "react";
import {LinearHolidaysCookie} from "../icons/LinearHolidaysCookie.js";
const styles={linear:LinearHolidaysCookie};
function Cookie({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cookie};
