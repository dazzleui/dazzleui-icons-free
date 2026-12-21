import {createElement} from "react";
import {LinearBuildingsArchway} from "../icons/LinearBuildingsArchway.js";
const styles={linear:LinearBuildingsArchway};
function Archway({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Archway};
