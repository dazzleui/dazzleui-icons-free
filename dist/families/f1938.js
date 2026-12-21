import {createElement} from "react";
import {LinearBuildingsFarm} from "../icons/LinearBuildingsFarm.js";
const styles={linear:LinearBuildingsFarm};
function Farm({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Farm};
