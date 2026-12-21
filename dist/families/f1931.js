import {createElement} from "react";
import {LinearBuildingsBuildings} from "../icons/LinearBuildingsBuildings.js";
const styles={linear:LinearBuildingsBuildings};
function Buildings({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Buildings};
