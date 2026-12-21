import {createElement} from "react";
import {LinearBuildingsGarage} from "../icons/LinearBuildingsGarage.js";
const styles={linear:LinearBuildingsGarage};
function Garage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Garage};
