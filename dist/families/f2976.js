import {createElement} from "react";
import {LinearMedicalHealthEyeAlt} from "../icons/LinearMedicalHealthEyeAlt.js";
const styles={linear:LinearMedicalHealthEyeAlt};
function EyeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EyeAlt};
