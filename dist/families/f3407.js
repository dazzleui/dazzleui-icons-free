import {createElement} from "react";
import {LinearWeatherHeatAlt} from "../icons/LinearWeatherHeatAlt.js";
const styles={linear:LinearWeatherHeatAlt};
function HeatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HeatAlt};
