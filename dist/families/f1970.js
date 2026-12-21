import {createElement} from "react";
import {LinearBuildingsHouseTree} from "../icons/LinearBuildingsHouseTree.js";
const styles={linear:LinearBuildingsHouseTree};
function HouseTree({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseTree};
