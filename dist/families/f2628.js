import {createElement} from "react";
import {LinearEnergyTowerBroadcast} from "../icons/LinearEnergyTowerBroadcast.js";
const styles={linear:LinearEnergyTowerBroadcast};
function TowerBroadcast({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TowerBroadcast};
