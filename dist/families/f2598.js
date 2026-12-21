import {createElement} from "react";
import {LinearEnergyLightbulbAlt} from "../icons/LinearEnergyLightbulbAlt.js";
const styles={linear:LinearEnergyLightbulbAlt};
function LightbulbAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LightbulbAlt};
