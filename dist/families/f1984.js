import {createElement} from "react";
import {LinearBuildingsPlaceOfWorship} from "../icons/LinearBuildingsPlaceOfWorship.js";
const styles={linear:LinearBuildingsPlaceOfWorship};
function PlaceOfWorship({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PlaceOfWorship};
