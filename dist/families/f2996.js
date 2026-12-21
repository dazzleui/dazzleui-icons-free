import {createElement} from "react";
import {LinearMedicalHealthThermometer} from "../icons/LinearMedicalHealthThermometer.js";
const styles={linear:LinearMedicalHealthThermometer};
function Thermometer({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Thermometer};
