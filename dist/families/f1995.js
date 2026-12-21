import {createElement} from "react";
import {LinearBuildingsTents} from "../icons/LinearBuildingsTents.js";
const styles={linear:LinearBuildingsTents};
function Tents({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Tents};
