import {createElement} from "react";
import {LinearBuildingsLandmark} from "../icons/LinearBuildingsLandmark.js";
const styles={linear:LinearBuildingsLandmark};
function Landmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Landmark};
