import {createElement} from "react";
import {LinearBuildingsHouseBolt} from "../icons/LinearBuildingsHouseBolt.js";
const styles={linear:LinearBuildingsHouseBolt};
function HouseBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseBolt};
