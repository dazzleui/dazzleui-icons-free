import {createElement} from "react";
import {LinearBuildingsHospital} from "../icons/LinearBuildingsHospital.js";
const styles={linear:LinearBuildingsHospital};
function Hospital({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Hospital};
