import {createElement} from "react";
import {LinearMedicalHealthKitMedical} from "../icons/LinearMedicalHealthKitMedical.js";
const styles={linear:LinearMedicalHealthKitMedical};
function KitMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {KitMedical};
