import {createElement} from "react";
import {LinearBuildingsHouseLock} from "../icons/LinearBuildingsHouseLock.js";
const styles={linear:LinearBuildingsHouseLock};
function HouseLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseLock};
