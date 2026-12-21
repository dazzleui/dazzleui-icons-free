import {createElement} from "react";
import {LinearMedicalHealthLaptopMedical} from "../icons/LinearMedicalHealthLaptopMedical.js";
const styles={linear:LinearMedicalHealthLaptopMedical};
function LaptopMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopMedical};
