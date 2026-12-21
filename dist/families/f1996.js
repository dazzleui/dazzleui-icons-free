import {createElement} from "react";
import {LinearBuildingsToiletPortable} from "../icons/LinearBuildingsToiletPortable.js";
const styles={linear:LinearBuildingsToiletPortable};
function ToiletPortable({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ToiletPortable};
