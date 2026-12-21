import {createElement} from "react";
import {LinearBuildingsBuilding} from "../icons/LinearBuildingsBuilding.js";
const styles={linear:LinearBuildingsBuilding};
function Building({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Building};
