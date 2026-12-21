import {createElement} from "react";
import {LinearHolidaysFireplace} from "../icons/LinearHolidaysFireplace.js";
const styles={linear:LinearHolidaysFireplace};
function Fireplace({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Fireplace};
