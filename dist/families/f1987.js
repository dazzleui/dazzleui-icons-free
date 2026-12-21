import {createElement} from "react";
import {LinearBuildingsSchool} from "../icons/LinearBuildingsSchool.js";
const styles={linear:LinearBuildingsSchool};
function School({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {School};
