import {createElement} from "react";
import {LinearEnergyShieldBolt} from "../icons/LinearEnergyShieldBolt.js";
const styles={linear:LinearEnergyShieldBolt};
function ShieldBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldBolt};
