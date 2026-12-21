import {createElement} from "react";
import {LinearBuildingsHouseMedical} from "../icons/LinearBuildingsHouseMedical.js";
const styles={linear:LinearBuildingsHouseMedical};
function HouseMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseMedical};
