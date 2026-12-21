import {createElement} from "react";
import {LinearWeatherCloudSunAlt} from "../icons/LinearWeatherCloudSunAlt.js";
const styles={linear:LinearWeatherCloudSunAlt};
function CloudSunAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudSunAlt};
