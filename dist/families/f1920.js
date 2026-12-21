import {createElement} from "react";
import {LinearBuildingsBuildingCheck} from "../icons/LinearBuildingsBuildingCheck.js";
const styles={linear:LinearBuildingsBuildingCheck};
function BuildingCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingCheck};
