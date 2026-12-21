import {createElement} from "react";
import {LinearBuildingsIndustry} from "../icons/LinearBuildingsIndustry.js";
const styles={linear:LinearBuildingsIndustry};
function Industry({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Industry};
