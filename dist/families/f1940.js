import {createElement} from "react";
import {LinearBuildingsFerrisWheel} from "../icons/LinearBuildingsFerrisWheel.js";
const styles={linear:LinearBuildingsFerrisWheel};
function FerrisWheel({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FerrisWheel};
