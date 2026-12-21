import {createElement} from "react";
import {LinearBuildingsBuildingNGO} from "../icons/LinearBuildingsBuildingNGO.js";
const styles={linear:LinearBuildingsBuildingNGO};
function BuildingNgo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingNgo};
