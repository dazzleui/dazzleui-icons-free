import {createElement} from "react";
import {LinearEducationGraduationHatAlt} from "../icons/LinearEducationGraduationHatAlt.js";
const styles={linear:LinearEducationGraduationHatAlt};
function GraduationHatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GraduationHatAlt};
