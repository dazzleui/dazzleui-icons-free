import {createElement} from "react";
import {LinearMedicalHealthSquareMedical} from "../icons/LinearMedicalHealthSquareMedical.js";
const styles={linear:LinearMedicalHealthSquareMedical};
function SquareMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareMedical};
