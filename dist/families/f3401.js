import {createElement} from "react";
import {LinearWeatherDropletAlt} from "../icons/LinearWeatherDropletAlt.js";
const styles={linear:LinearWeatherDropletAlt};
function DropletAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DropletAlt};
