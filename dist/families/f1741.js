import {createElement} from "react";
import {LinearAlertTriangleExclamation} from "../icons/LinearAlertTriangleExclamation.js";
const styles={linear:LinearAlertTriangleExclamation};
function TriangleExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TriangleExclamation};
