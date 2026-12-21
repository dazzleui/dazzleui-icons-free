import {createElement} from "react";
import {LinearBuildingsHospitalUser} from "../icons/LinearBuildingsHospitalUser.js";
const styles={linear:LinearBuildingsHospitalUser};
function HospitalUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HospitalUser};
