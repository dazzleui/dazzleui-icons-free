import {createElement} from "react";
import {LinearBuildingsIndustryWindows} from "../icons/LinearBuildingsIndustryWindows.js";
const styles={linear:LinearBuildingsIndustryWindows};
function IndustryWindows({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {IndustryWindows};
