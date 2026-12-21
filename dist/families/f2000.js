import {createElement} from "react";
import {LinearBuildingsTower} from "../icons/LinearBuildingsTower.js";
const styles={linear:LinearBuildingsTower};
function Tower({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Tower};
