import {createElement} from "react";
import {LinearBuildingsTent} from "../icons/LinearBuildingsTent.js";
const styles={linear:LinearBuildingsTent};
function Tent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Tent};
