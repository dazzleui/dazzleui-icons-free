import {createElement} from "react";
import {LinearAlertExclamation} from "../icons/LinearAlertExclamation.js";
const styles={linear:LinearAlertExclamation};
function Exclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Exclamation};
