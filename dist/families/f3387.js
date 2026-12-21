import {createElement} from "react";
import {LinearWeatherCloudMoon} from "../icons/LinearWeatherCloudMoon.js";
const styles={linear:LinearWeatherCloudMoon};
function CloudMoon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudMoon};
