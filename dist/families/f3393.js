import {createElement} from "react";
import {LinearWeatherCloudSleet} from "../icons/LinearWeatherCloudSleet.js";
const styles={linear:LinearWeatherCloudSleet};
function CloudSleet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudSleet};
