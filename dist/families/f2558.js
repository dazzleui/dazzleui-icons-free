import {createElement} from "react";
import {LinearEducationGraduationHat} from "../icons/LinearEducationGraduationHat.js";
const styles={linear:LinearEducationGraduationHat};
function GraduationHat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GraduationHat};
