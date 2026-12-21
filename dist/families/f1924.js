import {createElement} from "react";
import {LinearBuildingsBuildingLock} from "../icons/LinearBuildingsBuildingLock.js";
const styles={linear:LinearBuildingsBuildingLock};
function BuildingLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingLock};
