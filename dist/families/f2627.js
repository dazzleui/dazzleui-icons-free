import {createElement} from "react";
import {LinearEnergyTowerBroadcastSlash} from "../icons/LinearEnergyTowerBroadcastSlash.js";
const styles={linear:LinearEnergyTowerBroadcastSlash};
function TowerBroadcastSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TowerBroadcastSlash};
