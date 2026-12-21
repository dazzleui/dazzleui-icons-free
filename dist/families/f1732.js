import {createElement} from "react";
import {LinearAlertRotateExclamation} from "../icons/LinearAlertRotateExclamation.js";
const styles={linear:LinearAlertRotateExclamation};
function RotateExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RotateExclamation};
