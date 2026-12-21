import {createElement} from "react";
import {LinearMedicalHealthNoteMedical} from "../icons/LinearMedicalHealthNoteMedical.js";
const styles={linear:LinearMedicalHealthNoteMedical};
function NoteMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {NoteMedical};
