import {createElement} from "react";
import {LinearBuildingsBuildingFlag} from "../icons/LinearBuildingsBuildingFlag.js";
const styles={linear:LinearBuildingsBuildingFlag};
function BuildingFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingFlag};
