import {createElement} from "react";
import {LinearMedicalHealthSquareH} from "../icons/LinearMedicalHealthSquareH.js";
const styles={linear:LinearMedicalHealthSquareH};
function MedicalHealthSquareH({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MedicalHealthSquareH};
