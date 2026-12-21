import {createElement} from "react";
import {LinearAlertSquareExclamation} from "../icons/LinearAlertSquareExclamation.js";
const styles={linear:LinearAlertSquareExclamation};
function SquareExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareExclamation};
