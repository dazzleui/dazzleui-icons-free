import {createElement} from "react";
import {LinearBuildingsMountainCity} from "../icons/LinearBuildingsMountainCity.js";
const styles={linear:LinearBuildingsMountainCity};
function MountainCity({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MountainCity};
