import {createElement} from "react";
import {LinearBuildingsOilWell} from "../icons/LinearBuildingsOilWell.js";
const styles={linear:LinearBuildingsOilWell};
function OilWell({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {OilWell};
