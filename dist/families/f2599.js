import {createElement} from "react";
import {LinearEnergyLightbulbExclamationAlt} from "../icons/LinearEnergyLightbulbExclamationAlt.js";
const styles={linear:LinearEnergyLightbulbExclamationAlt};
function LightbulbExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LightbulbExclamationAlt};
