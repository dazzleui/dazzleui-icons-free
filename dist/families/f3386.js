import {createElement} from "react";
import {LinearWeatherCloudFog} from "../icons/LinearWeatherCloudFog.js";
const styles={linear:LinearWeatherCloudFog};
function CloudFog({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudFog};
