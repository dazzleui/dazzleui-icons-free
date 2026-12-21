import {createElement} from "react";
import {LinearEducationGraduationHatAlt2} from "../icons/LinearEducationGraduationHatAlt2.js";
const styles={linear:LinearEducationGraduationHatAlt2};
function GraduationHatAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GraduationHatAlt2};
