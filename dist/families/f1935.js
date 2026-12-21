import {createElement} from "react";
import {LinearBuildingsChurch} from "../icons/LinearBuildingsChurch.js";
const styles={linear:LinearBuildingsChurch};
function Church({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Church};
