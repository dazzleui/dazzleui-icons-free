import {createElement} from "react";
import {LinearBuildingsTentArrowDownToLine} from "../icons/LinearBuildingsTentArrowDownToLine.js";
const styles={linear:LinearBuildingsTentArrowDownToLine};
function TentArrowDownToLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TentArrowDownToLine};
