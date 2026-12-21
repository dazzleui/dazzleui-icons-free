import {createElement} from "react";
import {LinearHolidaysCookies} from "../icons/LinearHolidaysCookies.js";
const styles={linear:LinearHolidaysCookies};
function Cookies({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cookies};
