import {createElement} from "react";
import {LinearBuildingsLandmarkFlag} from "../icons/LinearBuildingsLandmarkFlag.js";
const styles={linear:LinearBuildingsLandmarkFlag};
function LandmarkFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LandmarkFlag};
