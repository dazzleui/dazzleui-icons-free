import {createElement} from "react";
import {LinearBuildingsFence} from "../icons/LinearBuildingsFence.js";
const styles={linear:LinearBuildingsFence};
function Fence({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Fence};
