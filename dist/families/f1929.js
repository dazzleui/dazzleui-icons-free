import {createElement} from "react";
import {LinearBuildingsBuildingXmark} from "../icons/LinearBuildingsBuildingXmark.js";
const styles={linear:LinearBuildingsBuildingXmark};
function BuildingXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingXmark};
