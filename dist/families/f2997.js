import {createElement} from "react";
import {LinearMedicalHealthVial} from "../icons/LinearMedicalHealthVial.js";
const styles={linear:LinearMedicalHealthVial};
function Vial({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Vial};
