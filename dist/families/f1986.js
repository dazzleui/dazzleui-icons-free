import {createElement} from "react";
import {LinearBuildingsSchoolFlag} from "../icons/LinearBuildingsSchoolFlag.js";
const styles={linear:LinearBuildingsSchoolFlag};
function SchoolFlag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SchoolFlag};
