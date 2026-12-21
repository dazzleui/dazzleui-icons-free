import {createElement} from "react";
import {LinearBuildingsCity} from "../icons/LinearBuildingsCity.js";
const styles={linear:LinearBuildingsCity};
function City({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {City};
