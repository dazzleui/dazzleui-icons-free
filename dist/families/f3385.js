import {createElement} from "react";
import {LinearWeatherCloudBolt} from "../icons/LinearWeatherCloudBolt.js";
const styles={linear:LinearWeatherCloudBolt};
function CloudBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudBolt};
