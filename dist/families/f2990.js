import {createElement} from "react";
import {LinearMedicalHealthPrescriptionBottleMedical} from "../icons/LinearMedicalHealthPrescriptionBottleMedical.js";
const styles={linear:LinearMedicalHealthPrescriptionBottleMedical};
function PrescriptionBottleMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PrescriptionBottleMedical};
