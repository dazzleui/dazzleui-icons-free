import {createElement} from "react";
import {LinearBuildingsMonument} from "../icons/LinearBuildingsMonument.js";
const styles={linear:LinearBuildingsMonument};
function Monument({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Monument};
