import {createElement} from "react";
import {LinearBuildingsHouseMedicalFlag} from "../icons/LinearBuildingsHouseMedicalFlag.js";
const styles={linear:LinearBuildingsHouseMedicalFlag};
function HouseMedicalFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseMedicalFlag};
