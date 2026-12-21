import {createElement} from "react";
import {LinearBuildingsHouseWindow} from "../icons/LinearBuildingsHouseWindow.js";
const styles={linear:LinearBuildingsHouseWindow};
function HouseWindow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseWindow};
