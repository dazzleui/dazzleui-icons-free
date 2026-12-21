import {createElement} from "react";
import {LinearMapsLocationCrosshairsSlash} from "../icons/LinearMapsLocationCrosshairsSlash.js";
const styles={linear:LinearMapsLocationCrosshairsSlash};
function LocationCrosshairsSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationCrosshairsSlash};
