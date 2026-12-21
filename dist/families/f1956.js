import {createElement} from "react";
import {LinearBuildingsHouseFire} from "../icons/LinearBuildingsHouseFire.js";
const styles={linear:LinearBuildingsHouseFire};
function HouseFire({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseFire};
