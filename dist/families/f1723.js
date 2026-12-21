import {createElement} from "react";
import {LinearAlertExclamationAlt} from "../icons/LinearAlertExclamationAlt.js";
const styles={linear:LinearAlertExclamationAlt};
function ExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ExclamationAlt};
