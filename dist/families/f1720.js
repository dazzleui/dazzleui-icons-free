import {createElement} from "react";
import {LinearAlertCircleInformation} from "../icons/LinearAlertCircleInformation.js";
const styles={linear:LinearAlertCircleInformation};
function CircleInformation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleInformation};
