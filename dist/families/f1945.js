import {createElement} from "react";
import {LinearBuildingsHospitals} from "../icons/LinearBuildingsHospitals.js";
const styles={linear:LinearBuildingsHospitals};
function Hospitals({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Hospitals};
