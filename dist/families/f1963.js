import {createElement} from "react";
import {LinearBuildingsHouseMedicalExclamation} from "../icons/LinearBuildingsHouseMedicalExclamation.js";
const styles={linear:LinearBuildingsHouseMedicalExclamation};
function HouseMedicalExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseMedicalExclamation};
