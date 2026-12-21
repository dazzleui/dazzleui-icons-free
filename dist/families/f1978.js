import {createElement} from "react";
import {LinearBuildingsLandmarkDome} from "../icons/LinearBuildingsLandmarkDome.js";
const styles={linear:LinearBuildingsLandmarkDome};
function LandmarkDome({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LandmarkDome};
