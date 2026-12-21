import {createElement} from "react";
import {LinearAlertSealExclamation} from "../icons/LinearAlertSealExclamation.js";
const styles={linear:LinearAlertSealExclamation};
function SealExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SealExclamation};
