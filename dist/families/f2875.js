import {createElement} from "react";
import {LinearHolidaysSkates} from "../icons/LinearHolidaysSkates.js";
const styles={linear:LinearHolidaysSkates};
function Skates({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Skates};
