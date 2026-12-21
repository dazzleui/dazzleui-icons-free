import {createElement} from "react";
import {LinearEducationGraduationHatAlt1} from "../icons/LinearEducationGraduationHatAlt1.js";
const styles={linear:LinearEducationGraduationHatAlt1};
function GraduationHatAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GraduationHatAlt1};
