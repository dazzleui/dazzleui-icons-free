import {createElement} from "react";
import {LinearBuildingsHouseSun} from "../icons/LinearBuildingsHouseSun.js";
const styles={linear:LinearBuildingsHouseSun};
function HouseSun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseSun};
