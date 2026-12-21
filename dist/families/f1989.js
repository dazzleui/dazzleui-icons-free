import {createElement} from "react";
import {LinearBuildingsTemple} from "../icons/LinearBuildingsTemple.js";
const styles={linear:LinearBuildingsTemple};
function Temple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Temple};
