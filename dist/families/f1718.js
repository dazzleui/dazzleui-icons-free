import {createElement} from "react";
import {LinearAlertCircleExclamationCheck} from "../icons/LinearAlertCircleExclamationCheck.js";
const styles={linear:LinearAlertCircleExclamationCheck};
function CircleExclamationCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleExclamationCheck};
