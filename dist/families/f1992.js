import {createElement} from "react";
import {LinearBuildingsTentArrowTurnLeft} from "../icons/LinearBuildingsTentArrowTurnLeft.js";
const styles={linear:LinearBuildingsTentArrowTurnLeft};
function TentArrowTurnLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TentArrowTurnLeft};
