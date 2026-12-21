import {createElement} from "react";
import {LinearAutomotiveBrakeWarning} from "../icons/LinearAutomotiveBrakeWarning.js";
const styles={linear:LinearAutomotiveBrakeWarning};
function BrakeWarning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BrakeWarning};
