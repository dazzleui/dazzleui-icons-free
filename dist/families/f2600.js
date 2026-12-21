import {createElement} from "react";
import {LinearEnergyLightbulbExclamation} from "../icons/LinearEnergyLightbulbExclamation.js";
const styles={linear:LinearEnergyLightbulbExclamation};
function LightbulbExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LightbulbExclamation};
