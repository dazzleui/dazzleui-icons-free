import {createElement} from "react";
import {LinearBuildingsHouseTurret} from "../icons/LinearBuildingsHouseTurret.js";
const styles={linear:LinearBuildingsHouseTurret};
function HouseTurret({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseTurret};
