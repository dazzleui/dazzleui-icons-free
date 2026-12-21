import {createElement} from "react";
import {LinearHolidaysAngel} from "../icons/LinearHolidaysAngel.js";
const styles={linear:LinearHolidaysAngel};
function Angel({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Angel};
