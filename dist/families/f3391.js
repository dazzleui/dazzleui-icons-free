import {createElement} from "react";
import {LinearWeatherCloudRainbow} from "../icons/LinearWeatherCloudRainbow.js";
const styles={linear:LinearWeatherCloudRainbow};
function CloudRainbow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudRainbow};
