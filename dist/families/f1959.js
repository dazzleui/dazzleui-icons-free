import {createElement} from "react";
import {LinearBuildingsHouseLine} from "../icons/LinearBuildingsHouseLine.js";
const styles={linear:LinearBuildingsHouseLine};
function HouseLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseLine};
