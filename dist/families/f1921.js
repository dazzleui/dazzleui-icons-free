import {createElement} from "react";
import {LinearBuildingsBuildingColumns} from "../icons/LinearBuildingsBuildingColumns.js";
const styles={linear:LinearBuildingsBuildingColumns};
function BuildingColumns({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingColumns};
