import {createElement} from "react";
import {LinearBuildingsBank} from "../icons/LinearBuildingsBank.js";
const styles={linear:LinearBuildingsBank};
function Bank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Bank};
