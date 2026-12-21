import {createElement} from "react";
import {LinearEnergyNetworkWired} from "../icons/LinearEnergyNetworkWired.js";
const styles={linear:LinearEnergyNetworkWired};
function NetworkWired({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {NetworkWired};
