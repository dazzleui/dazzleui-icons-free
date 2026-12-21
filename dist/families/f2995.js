import {createElement} from "react";
import {LinearMedicalHealthSuitcaseMedical} from "../icons/LinearMedicalHealthSuitcaseMedical.js";
const styles={linear:LinearMedicalHealthSuitcaseMedical};
function SuitcaseMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SuitcaseMedical};
