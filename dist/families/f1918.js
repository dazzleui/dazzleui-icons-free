import {createElement} from "react";
import {LinearBuildingsBuildingArrowRight} from "../icons/LinearBuildingsBuildingArrowRight.js";
const styles={linear:LinearBuildingsBuildingArrowRight};
function BuildingArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BuildingArrowRight};
